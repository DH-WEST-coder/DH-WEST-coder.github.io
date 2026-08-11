"""Open bundled Milky Way guide in the user's default browser."""

from __future__ import annotations

import sys
import subprocess
import webbrowser
from pathlib import Path


def guide_path() -> Path:
    """Return guide path in source checkout or PyInstaller bundle."""
    if getattr(sys, "frozen", False):
        return Path(sys._MEIPASS) / "docs" / "index.html"  # type: ignore[attr-defined]
    return Path(__file__).resolve().parents[1] / "docs" / "index.html"


def main() -> int:
    path = guide_path()
    if not path.is_file():
        return 1
    # macOS webbrowser may build invalid AppleScript when the app lives in a
    # Korean-named directory. `open` safely passes the filesystem path.
    if sys.platform == "darwin":
        try:
            subprocess.Popen(["open", str(path)])
            return 0
        except OSError:
            pass
    return 0 if webbrowser.open(path.as_uri(), new=1) else 1


if __name__ == "__main__":
    raise SystemExit(main())
