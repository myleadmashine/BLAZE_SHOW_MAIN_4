#!/usr/bin/env python3
"""Build the standalone BLAZE_SHOW_MAIN_4 static site into dist/.

The repository root is the editable source of the standalone site:
index.html, privacy.html, 404.html, robots.txt, sitemap.xml and assets/.
The build copies only the publishable files into dist/ so that the GitHub
Pages artifact has index.html directly in its root (no /campaigns/ route).
"""
from __future__ import annotations

import hashlib
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"

PUBLIC_FILES = [
    "index.html",
    "privacy.html",
    "404.html",
    "robots.txt",
    "sitemap.xml",
    ".nojekyll",
]
PUBLIC_DIRS = ["assets"]

REQUIRED = [
    "index.html",
    "privacy.html",
    "404.html",
    "robots.txt",
    "sitemap.xml",
    ".nojekyll",
    "assets/css/styles.css",
    "assets/css/site.css",
    "assets/js/site-config.js",
    "assets/js/config.js",
    "assets/js/app.js",
    "assets/js/quiz.js",
    "assets/js/gallery-data.js",
    "assets/js/tracking.js",
    "assets/js/video-manager.js",
    "assets/js/batyr-clans.js",
    "assets/media/blaze-logo.webp",
    "assets/media/poster-shorts-01.webp",
    "assets/media/poster-shorts-06.webp",
    "assets/media/blaze-main-4/og-blaze-main-4.jpg",
    "assets/media/blaze-main-4/01-bollywood/bollywood-vertical-poster.webp",
    "assets/media/blaze-main-4/photos/bollywood/1.webp",
    "assets/media/blaze-main-4/photos/carnival/carnival-01.webp",
    "assets/media/blaze-main-4/photos/povara/1-interaktiv.webp",
    "assets/media/blaze-main-4/photos/ruh/17.webp",
    "assets/media/blaze-main-4/photos/india/itc-maurya.webp",
    "assets/media/blaze-main-4/photos/video/review-1.webp",
    "assets/media/blaze-main-4/logos/centerkredit.webp",
    "assets/media/blaze-main-4/logos/eurasian.webp",
    "assets/media/blaze-main-4/logos/halyk.webp",
    "assets/media/blaze-main-4/logos/kaspi.webp",
    "assets/media/blaze-main-4/logos/kazmunaygaz.webp",
    "assets/media/blaze-main-4/logos/rbk.webp",
]

TEXT_SUFFIXES = {".html", ".css", ".js", ".txt", ".xml", ".json"}
FORBIDDEN = [
    "https://myleadmashine.github.io/BLAZE_SHOW_MAIN/",
    "/campaigns/",
    "campaigns/blaze-show-main-4",
    "../../assets/",
    "../../privacy.html",
]


def fail(message: str) -> None:
    print(f"build failed: {message}", file=sys.stderr)
    raise SystemExit(1)


def copy_publishable() -> None:
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True)

    for name in PUBLIC_FILES:
        src = ROOT / name
        if not src.is_file():
            fail(f"missing publishable file: {name}")
        shutil.copy2(src, DIST / name)

    ignore = shutil.ignore_patterns(".DS_Store", "Thumbs.db", "__pycache__", "*.pyc")
    for name in PUBLIC_DIRS:
        src = ROOT / name
        if not src.is_dir():
            fail(f"missing publishable directory: {name}")
        shutil.copytree(src, DIST / name, ignore=ignore)


def check_required() -> None:
    missing = [rel for rel in REQUIRED if not (DIST / rel).is_file()]
    if missing:
        fail("missing built files: " + ", ".join(missing))

    if not (DIST / "index.html").is_file():
        fail("dist/index.html is missing")
    if not (DIST / "index.html").read_text(encoding="utf-8").lstrip().lower().startswith("<!doctype html>"):
        fail("dist/index.html is not an HTML document")
    if (DIST / "campaigns").exists():
        fail("dist/campaigns must not exist")

    for rel in ["marketing", "scripts", "tests", ".github", "dist"]:
        if (DIST / rel).exists():
            fail(f"non-publishable entry leaked into dist: {rel}")


def check_text() -> None:
    for path in sorted(DIST.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in TEXT_SUFFIXES:
            continue
        text = path.read_text(encoding="utf-8")
        for phrase in FORBIDDEN:
            if phrase in text:
                fail(f"forbidden path {phrase!r} in {path.relative_to(DIST)}")


def digest() -> tuple[int, int, str]:
    files = sorted(p for p in DIST.rglob("*") if p.is_file())
    h = hashlib.sha256()
    total = 0
    for path in files:
        rel = path.relative_to(DIST).as_posix().encode("utf-8")
        data = path.read_bytes()
        total += len(data)
        h.update(rel + b"\0" + data + b"\0")
    return len(files), total, h.hexdigest()


def main() -> None:
    copy_publishable()
    check_required()
    check_text()
    count, total, sha = digest()
    index_size = (DIST / "index.html").stat().st_size
    print(f"parts: not used (standalone static site)")
    print(f"dist: {count} files, {total:,} bytes, sha256={sha}")
    print(f"dist/index.html: {index_size:,} bytes at repository artifact root")
    print("build OK")


if __name__ == "__main__":
    main()
