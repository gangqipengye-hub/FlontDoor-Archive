# Reproduce the corpus comparison

The inquiry is documented in `Followup.md`. The two input indexes are available from the source URLs printed in `evidence/corpus-check.json`.

~~~shell
python3 check_corpus.py kanashii.mid md5_to_paths.json list.txt
~~~

Use the unpacked 13,051-byte SMF from the previously verified Wayback capture. Confirm the input SHA-256 values reported by the script against the evidence file. The index comparison checks exact MD5 identity and original filename or path markers. The GeoCities list supplies filenames only.

The Python script is licensed under 0BSD. Evidence links point to the historical sources and do not grant media redistribution rights.
