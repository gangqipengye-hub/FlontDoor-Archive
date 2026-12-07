"""Compare a known SMF and archive filenames with public MIDI corpus indexes."""
import argparse
import hashlib
import json
from pathlib import Path

BASENAMES = {"kanashii.mid", "kichi.mid", "lapis_lazuli.mid", "dance_again.mid"}
MARKERS = ("flontdoor", "flont_door", "xhqjs083", "cosmic_blue", "悲しみの棲む森")


def matches(records):
    selected = []
    for digest, path in records:
        lower = path.casefold().replace("\\", "/")
        name = lower.rsplit("/", 1)[-1]
        if name in BASENAMES or any(marker in lower for marker in MARKERS):
            selected.append({"md5": digest, "path": path})
    return selected


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("smf", type=Path, help="unwrapped kanashii.mid")
    parser.add_argument("lakh_index", type=Path, help="official md5_to_paths.json")
    parser.add_argument("geocities_list", type=Path, help="GeoCities MIDI V1.2 list.txt")
    args = parser.parse_args()

    smf = args.smf.read_bytes()
    if not smf.startswith(b"MThd"):
        parser.error("provide the unwrapped Standard MIDI File")
    digest = hashlib.md5(smf).hexdigest()
    lakh_raw = args.lakh_index.read_bytes()
    geocities_raw = args.geocities_list.read_bytes()
    mapping = json.loads(lakh_raw)
    lines = geocities_raw.decode("utf-8-sig").splitlines()
    data = {
        "target_smf_md5": digest,
        "target_smf_sha256": hashlib.sha256(smf).hexdigest(),
        "lakh": {
            "source": "https://colinraffel.com/projects/lmd/md5_to_paths.json",
            "index_sha256": hashlib.sha256(lakh_raw).hexdigest(),
            "keys_seen": len(mapping),
            "exact_digest_paths": mapping.get(digest),
            "matching_names_or_paths": matches(
                (key, name) for key, names in mapping.items() for name in names
            ),
        },
        "geocities_midi_v1_2": {
            "source": "https://archive.org/download/TheGeocitiesMidiCollectionVersion1.2/list.txt",
            "list_sha256": hashlib.sha256(geocities_raw).hexdigest(),
            "lines_seen": len(lines),
            "matching_names_or_paths": matches((None, path) for path in lines),
        },
    }
    print(json.dumps(data, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
