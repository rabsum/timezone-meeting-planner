"""Fetch keyed public APIs using keys from the environment and write static JSON to data/.

Keys are read from environment variables named <API_NAME>_API_KEY (provided by GitHub Actions secrets).
Keys are never written to output files. Configure ENDPOINTS below for this project's APIs.
"""
import json
import os
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

# Each entry: name, secret env var, url (may contain {key}), output file.
ENDPOINTS: list[dict] = []


def main() -> int:
    Path("data").mkdir(exist_ok=True)
    status = {"refreshed_at": datetime.now(timezone.utc).isoformat(timespec="seconds"), "sources": {}}
    for ep in ENDPOINTS:
        key = os.environ.get(ep["secret"], "")
        if not key:
            status["sources"][ep["name"]] = "skipped: secret not configured"
            continue
        url = ep["url"].replace("{key}", key)
        req = urllib.request.Request(url, headers={"User-Agent": "static-data-refresh", **ep.get("headers", {})})
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                payload = json.loads(resp.read().decode("utf-8"))
        except Exception as exc:  # keep previous data on failure
            status["sources"][ep["name"]] = "error: " + type(exc).__name__
            continue
        text = json.dumps(payload, indent=2)
        if key in text:
            status["sources"][ep["name"]] = "error: response contained credential; not written"
            continue
        Path(ep["output"]).write_text(text + "\n", encoding="utf-8")
        status["sources"][ep["name"]] = "ok"
    Path("data/refresh-status.json").write_text(json.dumps(status, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(status))
    return 0


if __name__ == "__main__":
    sys.exit(main())
