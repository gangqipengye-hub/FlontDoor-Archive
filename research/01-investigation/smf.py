"""Read Standard MIDI Files and preserve the original text-event bytes."""
import argparse
import base64
import gzip
import hashlib
import io
import json
import struct
from pathlib import Path

LIMIT = 32 * 1024 * 1024
TEXT = {
    1: "text", 2: "copyright", 3: "sequence_or_track_name",
    4: "instrument", 5: "lyric", 6: "marker", 7: "cue",
    8: "program_name", 9: "device_name",
}


def digests(payload):
    return {
        "bytes": len(payload),
        "sha256": hashlib.sha256(payload).hexdigest(),
        "sha1_base32": base64.b32encode(hashlib.sha1(payload).digest()).decode("ascii"),
    }


def read_bounded(stream):
    result = stream.read(LIMIT + 1)
    if len(result) > LIMIT:
        raise ValueError(f"size exceeds {LIMIT} bytes")
    return result


def decode_text(payload):
    candidates = {}
    for encoding in ("ascii", "cp932", "shift_jis", "euc_jp", "iso2022_jp", "utf-8"):
        try:
            decoded = payload.decode(encoding)
        except UnicodeDecodeError:
            continue
        if all(character.isprintable() or character in "\t\r\n" for character in decoded):
            candidates.setdefault(decoded, []).append(encoding)
    return [{"text": text, "encodings": encodings} for text, encodings in candidates.items()]


def parse_track(data, base, number):
    def take(size):
        nonlocal position
        end = position + size
        if end > len(data):
            raise ValueError(f"truncated event at byte {base + position:#x}")
        value = data[position:end]
        position = end
        return value

    def vlq():
        value = 0
        for _ in range(4):
            byte = take(1)[0]
            value = (value << 7) | (byte & 0x7f)
            if byte < 0x80:
                return value
        raise ValueError(f"invalid VLQ at byte {base + position:#x}")

    position = tick = note_ons = 0
    running = None
    events = []
    channels = set()
    eot = False
    while position < len(data):
        tick += vlq()
        offset = base + position
        status = data[position] if position < len(data) else take(1)[0]
        if status >= 0x80:
            take(1)
        elif running is None:
            raise ValueError(f"missing running status at byte {offset:#x}")
        else:
            status = running

        if status == 0xff:
            running = None
            kind = take(1)[0]
            payload = take(vlq())
            if kind in TEXT:
                events.append({
                    "tick": tick, "offset": offset, "meta_type": f"{kind:02x}",
                    "kind": TEXT[kind], "hex": payload.hex(" "),
                    "text_candidates": decode_text(payload),
                })
            elif kind == 0x51:
                if len(payload) != 3 or payload == b"\0\0\0":
                    raise ValueError(f"invalid tempo at byte {offset:#x}")
                events.append({
                    "tick": tick, "offset": offset, "meta_type": "51",
                    "kind": "tempo", "microseconds_per_quarter": int.from_bytes(payload, "big"),
                })
            elif kind == 0x2f:
                if payload or position != len(data):
                    raise ValueError(f"invalid End of Track at byte {offset:#x}")
                eot = True
        elif status in (0xf0, 0xf7):
            running = None
            payload = take(vlq())
            events.append({"tick": tick, "offset": offset, "kind": "sysex",
                           "status": f"{status:02x}", "hex": payload.hex(" ")})
        elif 0x80 <= status <= 0xef:
            running = status
            command = status & 0xf0
            channel = (status & 0x0f) + 1
            channels.add(channel)
            payload = take(1 if command in (0xc0, 0xd0) else 2)
            if any(byte >= 0x80 for byte in payload):
                raise ValueError(f"invalid channel data at byte {offset:#x}")
            if command == 0x90 and payload[1]:
                note_ons += 1
            if command == 0xc0:
                events.append({"tick": tick, "offset": offset, "kind": "program_change",
                               "channel": channel, "program_zero_based": payload[0]})
        else:
            raise ValueError(f"unsupported SMF status {status:#x} at byte {offset:#x}")
    if not eot:
        raise ValueError(f"missing End of Track in track {number}")
    return {"number": number, "chunk_offset": base - 8, "bytes": len(data),
            "end_tick": tick, "channels": sorted(channels), "note_ons": note_ons,
            "events": events}


def inspect(wire):
    wrapped = wire.startswith(b"\x1f\x8b")
    payload = wire
    if wrapped:
        with gzip.GzipFile(fileobj=io.BytesIO(wire)) as compressed:
            payload = read_bounded(compressed)
    if len(payload) < 14 or payload[:4] != b"MThd":
        raise ValueError("missing MThd signature")
    size, fmt, declared, division = struct.unpack_from(">IHHH", payload, 4)
    if size < 6 or size + 8 > len(payload) or fmt not in (0, 1, 2) or not declared:
        raise ValueError("invalid SMF header")
    if fmt == 0 and declared != 1:
        raise ValueError("format 0 must contain one track")
    if division & 0x8000:
        fps = (division >> 8) - 256
        ticks_per_frame = division & 0xff
        if fps not in (-24, -25, -29, -30) or not ticks_per_frame:
            raise ValueError("invalid SMPTE division")
        time_base = {"smpte_code": fps, "ticks_per_frame": ticks_per_frame}
    else:
        if not division:
            raise ValueError("zero PPQN")
        time_base = {"ppqn": division}

    position = size + 8
    tracks = []
    other_chunks = []
    while position < len(payload):
        if len(payload) - position < 8:
            raise ValueError(f"truncated chunk header at byte {position:#x}")
        tag, length = struct.unpack_from(">4sI", payload, position)
        start = position + 8
        end = start + length
        if end > len(payload):
            raise ValueError(f"truncated chunk at byte {position:#x}")
        if tag == b"MTrk":
            tracks.append(parse_track(payload[start:end], start, len(tracks) + 1))
        else:
            other_chunks.append({"tag_hex": tag.hex(), "offset": position, "bytes": length})
        position = end
    if len(tracks) != declared:
        raise ValueError(f"declared {declared} tracks but read {len(tracks)}")

    return {
        "wrapper": "gzip" if wrapped else "none", "payload": digests(wire),
        "smf": {**digests(payload), "format": fmt, "track_count": declared,
                "time_base": time_base, "other_chunks": other_chunks, "tracks": tracks},
    }, payload


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", type=Path)
    parser.add_argument("--extract", type=Path, help="create a new unwrapped MIDI file")
    args = parser.parse_args()
    try:
        with args.path.open("rb") as file:
            result, payload = inspect(read_bounded(file))
        if args.extract is not None:
            with args.extract.open("xb") as output:
                output.write(payload)
    except (OSError, ValueError, EOFError) as error:
        parser.exit(1, f"{error}\n")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
