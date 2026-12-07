"""Extract the FlontDoor legacy catalogue's number, title, file label and author."""
import argparse
import csv
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

FIELDS = ("legacy_number", "title", "file_label", "credited_handle")


class Catalogue(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows = []
        self.works = {}
        self.links = {}

    def handle_starttag(self, tag, attrs):
        if tag == "tr":
            self.rows.append({"cells": [], "current": None, "links": []})
        elif self.rows and tag in ("td", "th"):
            row = self.rows[-1]
            content = []
            row["cells"].append(content)
            row["current"] = content
        elif self.rows and tag == "a":
            href = dict(attrs).get("href")
            if href:
                self.rows[-1]["links"].append(href)

    def handle_data(self, data):
        if self.rows and self.rows[-1]["current"] is not None:
            self.rows[-1]["current"].append(data)

    def handle_endtag(self, tag):
        if not self.rows:
            return
        if tag in ("td", "th"):
            self.rows[-1]["current"] = None
        elif tag == "tr":
            row = self.rows.pop()
            fields = [" ".join("".join(cell).split()) for cell in row["cells"]]
            if len(fields) != 5 or not re.fullmatch(r"[0-9]+", fields[0]):
                return
            number = int(fields[0])
            value = tuple(fields[1:4])
            if number in self.works and self.works[number] != value:
                raise ValueError(f"conflicting rows for legacy number {number}")
            self.works[number] = value
            by_extension = {}
            for href in row["links"]:
                extension = Path(urlsplit(href).path).suffix.casefold()
                if extension in (".mid", ".lzh"):
                    by_extension.setdefault(extension, href)
            self.links[number] = by_extension


def extract(text):
    catalogue = Catalogue()
    catalogue.feed(text)
    catalogue.close()
    if not catalogue.works:
        raise ValueError("no legacy catalogue rows matched the expected five-column structure")
    return catalogue


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", type=Path)
    parser.add_argument("--encoding", default="cp932")
    parser.add_argument("--original-url", help="include MIDI and LZH URLs resolved against the saved page’s original URL")
    args = parser.parse_args()
    try:
        catalogue = extract(args.path.read_text(encoding=args.encoding))
    except (OSError, ValueError, LookupError) as error:
        parser.exit(1, f"{error}\n")
    writer = csv.writer(sys.stdout, lineterminator="\n")
    if args.original_url:
        writer.writerow((*FIELDS, "midi_url", "lzh_url"))
    else:
        writer.writerow(FIELDS)
    for number, fields in sorted(catalogue.works.items()):
        references = []
        if args.original_url:
            for suffix in (".mid", ".lzh"):
                target = catalogue.links[number].get(suffix)
                references.append(urljoin(args.original_url, target) if target else "")
        writer.writerow((number, *fields, *references))


if __name__ == "__main__":
    main()
