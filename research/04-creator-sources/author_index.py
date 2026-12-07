"""Export the display names and account IDs in a saved FlontDoor author directory."""
import argparse
import csv
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, urljoin, urlsplit


class AuthorDirectory(HTMLParser):
    def __init__(self, original_url):
        super().__init__()
        self.original_url = original_url
        self.host = urlsplit(original_url).hostname
        self.current = None
        self.rows = set()

    def handle_starttag(self, tag, attrs):
        if tag != "a":
            return
        self.current = None
        href = dict(attrs).get("href")
        if not href:
            return
        url = urljoin(self.original_url, href)
        parts = urlsplit(url)
        if parts.scheme not in ("http", "https") or parts.hostname != self.host:
            return
        query = parse_qs(parts.query)
        accounts = query.get("command", [])
        if query.get("action") == ["userlist_userpage"] and len(accounts) == 1:
            self.current = (accounts[0], url, [])

    def handle_data(self, data):
        if self.current is not None:
            self.current[2].append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.current is not None:
            account, url, parts = self.current
            display_name = " ".join("".join(parts).split())
            if display_name:
                self.rows.add((account, display_name, url))
            self.current = None


def extract(html, original_url):
    directory = AuthorDirectory(original_url)
    directory.feed(html)
    directory.close()
    return sorted(directory.rows, key=lambda row: (row[0].casefold(), row))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("html", type=Path)
    parser.add_argument("original_url")
    parser.add_argument("--encoding", default="cp932")
    args = parser.parse_args()
    source = urlsplit(args.original_url)
    if source.scheme not in ("http", "https") or not source.hostname:
        parser.error("provide the original HTTP(S) URL of the directory")
    try:
        rows = extract(args.html.read_text(encoding=args.encoding), args.original_url)
    except (OSError, LookupError, UnicodeError, ValueError) as error:
        parser.exit(1, f"{error}\n")
    if not rows:
        parser.exit(1, "no FlontDoor author links found\n")
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(("account_id", "display_name", "original_profile_url"))
    writer.writerows(rows)


if __name__ == "__main__":
    main()
