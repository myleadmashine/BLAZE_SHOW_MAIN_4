#!/usr/bin/env python3
"""Verify the standalone BLAZE_SHOW_MAIN_4 source and built dist/ artifact."""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
NEW_URL = "https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/"
TEXT_SUFFIXES = {".html", ".css", ".js", ".txt", ".xml", ".json"}
FORBIDDEN = [
    "https://myleadmashine.github.io/BLAZE_SHOW_MAIN/",
    "/campaigns/",
    "campaigns/blaze-show-main-4",
    "../../assets/",
    "../../privacy.html",
]
SECTION_IDS = [
    "top", "main", "hero", "hero-mini-form", "show", "show-video", "reviews",
    "batyrs", "batyr-video", "offer", "how", "interactives", "carnival",
    "povara", "dances", "ruh", "corporate", "international", "india",
    "gallery", "gallery-filters", "gallery-grid", "packages", "packages-grid",
    "booking", "quiz", "general-videos", "faq",
]
SILVER = "от 125 000 ₸"
GOLD = "899 000 ₸"
PLATINUM = "от 2 500 000 ₸"


def fail(message: str) -> None:
    print(f"verify failed: {message}", file=sys.stderr)
    raise SystemExit(1)


def read(rel: str, base: Path = DIST) -> str:
    path = base / rel
    if not path.is_file():
        fail(f"missing file: {rel}")
    return path.read_text(encoding="utf-8")


def dist_text_files() -> list[Path]:
    return [
        p for p in sorted(DIST.rglob("*"))
        if p.is_file() and p.suffix.lower() in TEXT_SUFFIXES
    ]


def check_dist_shape() -> None:
    if not (DIST / "index.html").is_file():
        fail("dist/index.html is missing")
    for rel in ["marketing", "scripts", "tests", ".github", "campaigns"]:
        if (DIST / rel).exists():
            fail(f"dist must not contain {rel}/")
    for rel in [
        "privacy.html", "404.html", "robots.txt", "sitemap.xml", ".nojekyll",
        "assets/css/styles.css", "assets/css/site.css",
    ]:
        if not (DIST / rel).is_file():
            fail(f"missing artifact file: {rel}")


def check_forbidden_paths() -> None:
    for path in dist_text_files():
        text = path.read_text(encoding="utf-8")
        rel = path.relative_to(DIST).as_posix()
        for bad in FORBIDDEN:
            if bad in text:
                fail(f"forbidden path {bad!r} in dist/{rel}")
        if "Повара" in text:
            fail(f"old spelling «Повара» found in dist/{rel}")


def check_seo() -> None:
    index = read("index.html")
    expected = [
        f'<link rel="canonical" href="{NEW_URL}">',
        f'<meta property="og:url" content="{NEW_URL}">',
        f'<meta property="og:image" content="{NEW_URL}assets/media/blaze-main-4/og-blaze-main-4.jpg">',
        f'<meta name="twitter:image" content="{NEW_URL}assets/media/blaze-main-4/og-blaze-main-4.jpg">',
        f'"url": "{NEW_URL}"',
        'name="robots" content="index,follow,max-image-preview:large"',
    ]
    for item in expected:
        if item not in index:
            fail(f"index.html missing SEO/link token: {item}")
    if "Звёзды Болливуда" not in index:
        fail("index.html has no v4 title/content")
    if index.count('id="hero-mini-form"') != 1:
        fail("hero mini-form is missing")
    for sid in SECTION_IDS:
        if f'id="{sid}"' not in index:
            fail(f"index.html missing section id={sid}")

    privacy = read("privacy.html")
    if f'<link rel="canonical" href="{NEW_URL}privacy.html">' not in privacy:
        fail("privacy.html canonical is not standalone")
    if 'href="assets/css/site.css"' not in privacy:
        fail("privacy.html does not use assets/css/site.css")

    not_found = read("404.html")
    if "скидк" in not_found.lower():
        fail("404.html still contains discount copy")
    if 'href="index.html"' not in not_found:
        fail("404.html does not link to standalone index.html")
    if 'href="assets/css/site.css"' not in not_found:
        fail("404.html does not use assets/css/site.css")

    robots = read("robots.txt")
    if f"Sitemap: {NEW_URL}sitemap.xml" not in robots:
        fail("robots.txt does not point to the standalone sitemap")

    sitemap = read("sitemap.xml")
    for loc in [NEW_URL, NEW_URL + "privacy.html"]:
        if f"<loc>{loc}</loc>" not in sitemap:
            fail(f"sitemap.xml missing {loc}")
    if "campaigns" in sitemap:
        fail("sitemap.xml contains campaigns route")


def check_asset_references() -> None:
    # HTML references resolve from the document root (dist/).
    for html in ["index.html", "privacy.html", "404.html"]:
        text = read(html)
        for attr in re.findall(r'(?:src|href)="([^"]+)"', text):
            if attr.startswith(("http://", "https://", "//", "mailto:", "tel:", "#", "data:")):
                continue
            local = attr.split("#")[0].split("?")[0]
            if not local:
                continue
            if not (DIST / local).is_file():
                fail(f"{html} references missing local file: {attr}")

    # CSS references resolve from the CSS file directory.
    for css in sorted((DIST / "assets" / "css").glob("*.css")):
        text = css.read_text(encoding="utf-8")
        for raw in re.findall(r"url\(([^)]+)\)", text):
            url = raw.strip().strip("\"'")
            if url.startswith(("http://", "https://", "//", "data:", "#")):
                continue
            target = (css.parent / url).resolve()
            if not target.is_file():
                fail(f"{css.name} references missing file: {url}")

    # JS media paths are document-relative (assets/media/...).
    for js in sorted((DIST / "assets" / "js").glob("*.js")):
        text = js.read_text(encoding="utf-8")
        for url in re.findall(r'["\'](assets/[A-Za-z0-9_./-]+\.(?:webp|jpg|jpeg|png|svg))["\']', text):
            if not (DIST / url).is_file():
                fail(f"{js.name} references missing media: {url}")
        if "../../assets/" in text:
            fail(f"{js.name} still contains parent campaign paths")

    # CSS must not contain the old campaign-relative path either.
    for css in sorted((DIST / "assets" / "css").glob("styles.css")):
        if "../../assets/" in css.read_text(encoding="utf-8"):
            fail("styles.css still contains ../../assets/ paths")


def check_data() -> None:
    config = read("assets/js/config.js")
    for price in [SILVER, GOLD, PLATINUM]:
        if price not in config:
            fail(f"config.js missing price: {price}")
    for token in [
        "Три танцевальных номера — 375 000 ₸",
        "silverDanceBundle: 375000",
        "goldPrice: 899000",
        "platinumFrom: 2500000",
        "fh3sidioha",
        "1Ct2NSd6WSC_hZtoOzpjM1EELlfqHXZb1",
        "1wIopZJnrHW4vJkCV2DdThWB-oyhYEKcn",
        "1icfYY_yil5xXlDEQp5OZ8QBkO2TU3Gue",
        "1Zy_EC280N6vYqJextPMl5JFDxu0Qenal",
        "wMjaOZtEwvs",
        "owz7uufpqn",
        "1Uwgw4H63icdAyCDCQTN-lrHfWUQ8jTlC",
        "Организации,<br><em>которые нам доверяют.</em>",
        "Taj Mahal New Delhi",
        "НЬЮ-ДЕЛИ, ИНДИЯ · 2023",
        "РЕАЛЬНЫЕ ЭМОЦИИ",
        "Повора",
        "Рух —",
    ]:
        if token not in config:
            fail(f"config.js missing expected v4 token: {token}")
    if "скидк" in config.lower():
        fail("config.js contains discount copy")
    for bad in ["30-лет", "30 лет", "~100 посольств", "100 посольств", "Повара", "ITC Maurya", "Гипотеза, которую мы проверяем", "салата"]:
        if bad in config:
            fail(f"config.js contains forbidden/unconfirmed text: {bad}")

    index = read("index.html")
    for bad in ["ITC Maurya", "Мы были там", "Вот доказательства", "hero-poster-card", "show-poster", "hero-salad"]:
        if bad in index:
            fail(f"index.html contains obsolete text/markup: {bad}")

    gallery = read("assets/js/gallery-data.js")
    sources = re.findall(r'src: "(assets/media/blaze-main-4/photos/[^"]+)"', gallery)
    tall = re.findall(r'orientation: "tall"', gallery)
    wide = re.findall(r'orientation: "wide"', gallery)
    if len(sources) != 110:
        fail(f"gallery-data.js has {len(sources)} items, expected 110")
    if len(set(sources)) != 110:
        fail("gallery-data.js contains duplicate photo paths")
    if len(tall) != 90 or len(wide) != 20:
        fail(f"gallery orientation counts are {len(tall)}/{len(wide)}, expected 90/20")
    for src in sources:
        if not (DIST / src).is_file():
            fail(f"gallery photo missing from dist: {src}")
    if "Повора" not in gallery:
        fail("gallery-data.js has no «Повора» captions")

    logos = sorted((DIST / "assets" / "media" / "blaze-main-4" / "logos").glob("*.webp"))
    if len(logos) != 6:
        fail(f"expected 6 real logos in dist, found {len(logos)}")
    photo_count = len(list((DIST / "assets" / "media" / "blaze-main-4" / "photos").rglob("*.webp")))
    if photo_count < 106:
        fail(f"expected at least 106 real photo files, found {photo_count}")

    tracking = read("assets/js/tracking.js")
    for token in ['gtm: ""', 'ga4: ""', 'googleAds: ""', 'metaPixel: ""',
                  'yandexMetrika: ""', 'clarity: ""', "webvisor: false"]:
        if token not in tracking:
            fail(f"tracking.js placeholder not empty: {token}")
    for event in ["first_screen_view", "cta_click", "quiz_open", "quiz_start",
                  "quiz_step", "batyr_select", "lead_submit", "whatsapp_transition"]:
        if event not in tracking:
            fail(f"tracking.js does not declare event: {event}")

    clans = read("assets/js/batyr-clans.js")
    groups = re.findall(r"clans: \[([^\]]*)\]", clans)
    names = [n for group in groups for n in re.findall(r'"([^"]+)"', group)]
    if len(names) != 28:
        fail(f"batyr-clans.js has {len(names)} suggestions, expected 28")
    if "неполный" not in clans:
        fail("batyr-clans.js lost the incomplete-list note")

    workflow = ROOT / ".github" / "workflows" / "pages.yml"
    if not workflow.is_file():
        fail("GitHub Actions workflow is missing")
    wf = workflow.read_text(encoding="utf-8")
    for token in [
        "python scripts/build_site.py",
        "python scripts/verify_site.py",
        "node --test",
        "actions/upload-pages-artifact",
        "path: dist",
        "actions/deploy-pages",
        "pages: write",
        "id-token: write",
    ]:
        if token not in wf:
            fail(f"workflow missing: {token}")


def main() -> None:
    check_dist_shape()
    check_forbidden_paths()
    check_seo()
    check_asset_references()
    check_data()
    print("verify OK")


if __name__ == "__main__":
    main()
