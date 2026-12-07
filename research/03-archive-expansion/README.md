# FlontDoor archive expansion

The research findings and source URLs are in `Archive-Expansion.md`. The CSVs record catalogue observations and original file links. The two catalogue numbering systems have different scopes and should stay distinct when importing these CSVs.

~~~sh
python3 legacy_catalogue.py bms_file.html --original-url http://www.flontdoor.com/bms_file.html
~~~

Rows with Japanese text are UTF-8 in the CSV. When opening in a spreadsheet, import names and URLs as text. For the later linkless edition of the catalogue, run the same command without `--original-url`.

The evidence directory includes the curated ARC manifest, static LHa member verification and exact HTTP/search logs. The archive package and recorded music are available only through the source links. The 0BSD licence applies to the Python code in this package.
