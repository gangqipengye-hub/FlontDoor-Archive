"""Export indexed FlontDoor work numbers, titles and credited handles from saved HTML."""
import argparse
import csv
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from archive import decode_html
from smf import read_bounded

FIELDS = ("snapshot_utc", "work_number", "title", "credited_handle")


class WorkRows(HTMLParser):
    def __init__(self):
        super().__init__()
        self.row = None
        self.cell = None
        self.works = {}

    def handle_starttag(self, tag, attrs):
        if tag == "tr":
            self.row = []
            self.cell = None
        if self.row is None:
            return
        if tag in ("td", "th"):
            self.cell = {"text": [], "links": []}
            self.row.append(self.cell)
        if tag == "a" and self.cell is not None:
            href = dict(attrs).get("href")
            if href:
                self.cell["links"].append(href)

    def handle_data(self, data):
        if self.cell is not None:
            self.cell["text"].append(data)

    def handle_endtag(self, tag):
        if tag in ("td", "th"):
            self.cell = None
        if tag == "tr" and self.row is not None:
            self.extract_work()
            self.row = None
            self.cell = None

    def extract_work(self):
        for index, cell in enumerate(self.row):
            for link in cell["links"]:
                params = parse_qs(urlsplit(link).query)
                if params.get("action") != ["getfile"] or params.get("type") != ["midi"]:
                    continue
                number = params.get("number", [""])[0]
                if not re.fullmatch(r"[0-9]+", number):
                    continue
                fields = [" ".join("".join(entry["text"]).split()) for entry in self.row]
                try:
                    anchor = fields.index(number, index + 1)
                except ValueError:
                    continue
                if anchor + 2 < len(fields) and all(fields[anchor + 1:anchor + 3]):
                    self.works.setdefault(int(number), tuple(fields[anchor + 1:anchor + 3]))
                    return


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("snapshot_utc", help="14-digit Wayback capture timestamp")
    parser.add_argument("path", type=Path)
    parser.add_argument("--encoding")
    args = parser.parse_args()
    if not re.fullmatch(r"[0-9]{14}", args.snapshot_utc):
        parser.error("provide a 14-digit capture timestamp")
    try:
        with args.path.open("rb") as stream:
            page, _ = decode_html(read_bounded(stream), args.encoding)
        catalog = WorkRows()
        catalog.feed(page)
        catalog.close()
    except (OSError, ValueError, LookupError) as error:
        parser.exit(1, f"{error}\n")
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(FIELDS)
    for number, (title, handle) in sorted(catalog.works.items()):
        writer.writerow((args.snapshot_utc, number, title, handle))


if __name__ == "__main__":
    main()
