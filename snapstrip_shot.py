# language: Python · file: snapstrip_shot.py · runtime: Python 3.10 + playwright 1.58 · target: Windows
# *Ambil screenshot section #testimonials dan #faq (desktop + mobile) dari localhost:3000.
# *Usage: python snapstrip_shot.py
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

OUT = Path(__file__).parent / ".playwright-mcp"
URL = "http://localhost:3000"


async def shoot(pw, name, width, height, mobile=False):
    browser = await pw.chromium.launch()
    ctx = await browser.new_context(
        viewport={"width": width, "height": height},
        device_scale_factor=2,
        is_mobile=mobile,
        has_touch=mobile,
    )
    page = await ctx.new_page()
    await page.goto(URL, wait_until="networkidle")
    # preload: dismiss preloader kalau ada
    await page.wait_for_timeout(2500)
    for anchor in ("#testimonials", "#faq"):
        el = page.locator(anchor)
        if await el.count() == 0:
            print(f"MISSING {anchor}")
            continue
        await el.scroll_into_view_if_needed()
        await page.wait_for_timeout(1600)
        path = OUT / f"{name}-{anchor[1:]}.png"
        await el.screenshot(path=str(path))
        print("OK", path)
    # console errors
    await browser.close()


async def main():
    OUT.mkdir(exist_ok=True)
    async with async_playwright() as pw:
        await shoot(pw, "desk", 1440, 1000)
        await shoot(pw, "mob", 390, 844, mobile=True)


asyncio.run(main())