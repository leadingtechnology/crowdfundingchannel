from playwright.sync_api import sync_playwright

PAGES = [
    ("http://localhost:3000", "/tmp/ss_top.png"),
    ("http://localhost:3000/platforms", "/tmp/ss_platforms.png"),
    ("http://localhost:3000/platforms/creal", "/tmp/ss_platform_detail.png"),
    ("http://localhost:3000/articles/real-estate-cf/fudousan-cf-hajimekata", "/tmp/ss_article.png"),
]

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    for url, path in PAGES:
        page.goto(url)
        page.wait_for_load_state("networkidle")
        page.screenshot(path=path, full_page=True)
        print(f"OK: {url} -> {path}")
    browser.close()
