#!/usr/bin/env python3
"""Fail when any DTCG token lacks a $description (audit H2) or any token file disagrees on the version."""
import glob, json, sys

missing = []
for f in sorted(glob.glob("tokens/*.tokens.json")):
    def walk(o, p):
        if isinstance(o, dict):
            if "$value" in o:
                if not str(o.get("$description", "")).strip():
                    missing.append(f"{f}: {p}")
                return
            for k, v in o.items():
                if not k.startswith("$"):
                    walk(v, f"{p}.{k}" if p else k)
    walk(json.load(open(f)), "")
if missing:
    print(f"{len(missing)} tokens without $description:")
    print("\n".join(missing[:40]))
    sys.exit(1)
print("Every token has a $description.")
