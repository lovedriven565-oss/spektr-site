from __future__ import annotations

import argparse
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("Pillow is not installed. Install it with: pip install pillow")
    sys.exit(1)


DEFAULT_EXCLUDES = {
    ".git",
    ".next",
    "node_modules",
    "dist",
    "build",
    "coverage",
    "__pycache__",
}

SOURCE_EXTENSIONS = {".jpg", ".jpeg", ".png"}


def should_skip(path: Path, root: Path, excluded_dirs: set[str]) -> bool:
    relative = path.relative_to(root)
    return any(part in excluded_dirs for part in relative.parts)


def convert_image(source: Path, quality: int) -> tuple[bool, str]:
    destination = source.with_suffix(".webp")

    if destination.exists():
        return False, f"SKIP (exists): {destination}"

    try:
        with Image.open(source) as img:
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGBA" if "A" in img.getbands() else "RGB")
            img.save(destination, "WEBP", quality=quality, method=6)

        source.unlink()
        return True, f"OK: {source} -> {destination}"
    except Exception as exc:  # noqa: BLE001
        return False, f"ERROR: {source} ({exc})"


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Convert JPG/PNG images to WEBP recursively and delete originals"
    )
    parser.add_argument(
        "--root",
        default=".",
        help="Root folder to scan (default: current directory)",
    )
    parser.add_argument(
        "--quality",
        type=int,
        default=85,
        help="WEBP quality 0-100 (default: 85)",
    )
    parser.add_argument(
        "--exclude",
        nargs="*",
        default=sorted(DEFAULT_EXCLUDES),
        help="Directory names to exclude",
    )

    args = parser.parse_args()

    if args.quality < 0 or args.quality > 100:
        print("--quality must be in range 0..100")
        return 2

    root = Path(args.root).resolve()
    if not root.exists() or not root.is_dir():
        print(f"Invalid root directory: {root}")
        return 2

    excluded_dirs = set(args.exclude)

    converted = 0
    skipped = 0
    errors = 0

    files = sorted(root.rglob("*"))
    for file_path in files:
        if not file_path.is_file():
            continue
        if should_skip(file_path, root, excluded_dirs):
            continue

        if file_path.suffix.lower() not in SOURCE_EXTENSIONS:
            continue

        ok, message = convert_image(file_path, args.quality)
        print(message)

        if message.startswith("SKIP"):
            skipped += 1
        elif ok:
            converted += 1
        else:
            errors += 1

    print("\nSummary")
    print(f"Converted: {converted}")
    print(f"Skipped:   {skipped}")
    print(f"Errors:    {errors}")

    return 1 if errors > 0 else 0


if __name__ == "__main__":
    raise SystemExit(main())
