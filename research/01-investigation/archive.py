"""Query Wayback CDX, extract links from saved HTML, or scan local CDX files."""
import argparse
import codecs
import gzip
import io
import json
import re
import sys
import time
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote_plus, urlencode, urljoin, urlsplit
from urllib.request import Request, urlopen

from smf import read_bounded

CDX = "https://web.archive.org/cdx/search/cdx"
CHARSET = re.compile(br"""charset\s*=\s*["']?([a-z0-9_-]+)""", re.I)
EXTENSIONS = {".mid", ".midi", ".flk", ".lzh", ".zip", ".rar",
              ".html", ".htm", ".cgi", ".txt", ".dat"}


def request_json(url, timeout):
    request = Request(url, headers={"Accept": "application/json",
                                    "User-Agent": "FlontDoor-Research/1.0"})
    with urlopen(request, timeout=timeout) as response:
        body = read_bounded(response)
        if response.headers.get("Content-Encoding", "").lower() == "gzip":
            with gzip.GzipFile(fileobj=io.BytesIO(body)) as compressed:
                body = read_bounded(compressed)
        return json.loads(body) if body.strip() else []


def parse_cdx(data):
    if data == []:
        return [], None
    if not isinstance(data, list) or not data or not isinstance(data[0], list):
        raise ValueError("unexpected CDX response shape")
    header = data[0]
    if not {"original", "timestamp"}.issubset(header):
        raise ValueError("unexpected CDX fields")
    rows = data[1:]
    resume = None
    if len(rows) >= 2 and rows[-2] == [] and isinstance(rows[-1], list) and len(rows[-1]) == 1:
        resume = unquote_plus(rows[-1][0])
        rows = rows[:-2]
    if any(not isinstance(row, list) or len(row) != len(header) for row in rows):
        raise ValueError("malformed CDX row")
    return [dict(zip(header, row)) for row in rows], resume


def query(args):
    params = {"url": args.target, "output": "json"}
    if args.scope != "exact":
        params["matchType"] = args.scope
    if args.start:
        params["from"] = args.start
    if args.end:
        params["to"] = args.end
    if args.limit:
        params.update(limit=args.limit, showResumeKey="true")
    if args.resume_key:
        params["resumeKey"] = args.resume_key
    seen_keys = set()
    for page in range(args.pages):
        if page:
            time.sleep(2)
        url = f"{CDX}?{urlencode(params)}"
        rows, next_key = parse_cdx(request_json(url, args.timeout))
        print(json.dumps({"request": url, "records": rows, "resume_key": next_key,
                          "has_more": next_key is not None}, ensure_ascii=False), flush=True)
        if not next_key:
            break
        if next_key in seen_keys:
            raise ValueError("repeated CDX resumption key")
        seen_keys.add(next_key)
        params["resumeKey"] = next_key


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = []

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in ("href", "src", "action") and value and value.strip() and not value.startswith("#"):
                self.references.append((tag, key, value))


def decode_html(content, override=None):
    match = CHARSET.search(content[:8192])
    declared = match.group(1).decode("ascii").lower() if match else None
    if declared in {"x-sjis", "sjis", "shift_jis", "shift-jis", "windows-31j", "ms932"}:
        declared = "cp932"
    if override:
        return content.decode(override), codecs.lookup(override).name
    candidates = ["utf-8-sig"] if content.startswith(b"\xef\xbb\xbf") else []
    if b"\x1b$" in content:
        candidates.append("iso2022_jp")
    candidates.extend([declared, "utf-8", "cp932", "shift_jis", "euc_jp", "iso2022_jp"])
    for codec in dict.fromkeys(filter(None, candidates)):
        try:
            return content.decode(codec), codecs.lookup(codec).name
        except (LookupError, UnicodeDecodeError):
            continue
    raise ValueError("no strict HTML decoding candidate; supply --encoding after inspection")


def extract_links(args):
    with args.path.open("rb") as stream:
        page = read_bounded(stream)
    html, encoding = decode_html(page, args.encoding)
    parser = LinkParser()
    parser.feed(html)
    references = []
    seen = set()
    for tag, attr, value in parser.references:
        source = "".join(value.splitlines()).replace("\t", "").strip()
        resolved = urljoin(args.original, source)
        parsed = urlsplit(resolved)
        if parsed.scheme not in ("http", "https") or not parsed.hostname:
            continue
        suffix = Path(parsed.path).suffix.lower()
        if args.relevant_only and suffix not in EXTENSIONS and not parsed.path.endswith("/"):
            continue
        entry = tag, attr, resolved
        if entry not in seen:
            references.append({"tag": tag, "attribute": attr, "raw": value, "resolved": resolved})
            seen.add(entry)
    print(json.dumps({"encoding": encoding, "original": args.original, "links": references},
                     ensure_ascii=False, indent=2))


def scan(args):
    needle = args.needle.encode("ascii").lower()
    for path in args.paths:
        opener = gzip.open if path.suffix.lower() == ".gz" else open
        matches = 0
        with opener(path, "rb") as stream:
            for number, line in enumerate(stream, start=1):
                if needle in line.lower():
                    print(json.dumps({"path": str(path), "line": number,
                                      "record": line.rstrip(b"\r\n").decode("utf-8", "backslashreplace")},
                                     ensure_ascii=False), flush=True)
                    matches += 1
        print(f"{path}: {matches} matching index lines", file=sys.stderr)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    subcommands = parser.add_subparsers(dest="command", required=True)

    cdx = subcommands.add_parser("cdx")
    cdx.add_argument("target")
    cdx.add_argument("--scope", choices=("exact", "prefix", "host", "domain"), default="exact")
    cdx.add_argument("--from", dest="start")
    cdx.add_argument("--to", dest="end")
    cdx.add_argument("--limit", type=int)
    cdx.add_argument("--pages", type=int, default=1)
    cdx.add_argument("--timeout", type=float, default=25)
    cdx.add_argument("--resume-key")
    cdx.set_defaults(run=query)

    links = subcommands.add_parser("links")
    links.add_argument("path", type=Path)
    links.add_argument("original", help="original site URL, before Wayback replay")
    links.add_argument("--encoding")
    links.add_argument("--relevant-only", action="store_true")
    links.set_defaults(run=extract_links)

    index = subcommands.add_parser("scan-index")
    index.add_argument("needle")
    index.add_argument("paths", nargs="+", type=Path)
    index.set_defaults(run=scan)

    args = parser.parse_args()
    if args.command == "cdx" and (
        not 1 <= args.pages <= 50 or args.timeout <= 0 or
        (args.limit is not None and not 1 <= args.limit <= 2000) or
        (args.pages > 1 and args.limit is None)
    ):
        parser.error("use 1 to 50 pages, a positive timeout, and a limit of 1 to 2000 for pagination")
    try:
        args.run(args)
    except (OSError, ValueError, LookupError, EOFError) as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
