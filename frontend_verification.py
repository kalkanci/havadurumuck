import os
import sys
import time
from playwright.sync_api import Page, expect, sync_playwright

def test_offline_banner(page: Page):
    # 1. Start App in online mode
    page.goto("http://localhost:3000/")

    # Let app settle. Wait for splash screen to disappear to be sure.
    time.sleep(2)

    # 2. Simulate going offline
    page.context.set_offline(True)

    # Since React and the useNetworkStatus hook listen to window 'offline' events,
    # and playwright context offline might not instantly trigger it, let's wait a bit.
    # We can also manually trigger it if needed, but playwright usually does.
    time.sleep(1)

    # Dispatch the offline event manually just in case Playwright's set_offline doesn't trigger the window event perfectly in all setups.
    page.evaluate("window.dispatchEvent(new Event('offline'))")

    # 4. Wait for the banner to be visible
    banner_text = page.locator("text=İnternet bağlantısı yok. Çevrimdışı modda çalışıyorsunuz.")
    expect(banner_text).to_be_visible(timeout=5000)

    # Capture the screenshot of the banner
    os.makedirs("/home/jules/verification", exist_ok=True)
    page.screenshot(path="/home/jules/verification/offline_banner.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        # Mock location so the app gets past the splash screen
        context = browser.new_context(
            permissions=["geolocation"],
            geolocation={"latitude": 41.0082, "longitude": 28.9784}
        )
        page = context.new_page()
        try:
            test_offline_banner(page)
            print("Frontend verification completed successfully.")
        except Exception as e:
            print(f"Error during verification: {e}")
            sys.exit(1)
        finally:
            browser.close()
