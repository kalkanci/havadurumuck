from playwright.sync_api import sync_playwright

def run_cuj(page, context):
    page.goto("http://localhost:3000")

    # Wait for the initial 'SplashScreen' to disappear
    page.locator("text=Konum Bekleniyor...").wait_for(state="hidden", timeout=10000)
    page.wait_for_timeout(1000)

    # Bypass PWA Install Banner if it appears
    page.evaluate("sessionStorage.setItem('pwa_dismissed', 'true')")
    page.reload()

    page.locator("text=Konum Bekleniyor...").wait_for(state="hidden", timeout=10000)
    page.wait_for_timeout(1000)

    # Simulate offline mode
    context.set_offline(True)
    page.evaluate("window.dispatchEvent(new Event('offline'))")

    page.wait_for_timeout(2000) # Give time for the UI to update

    # Take screenshot of the offline banner
    page.screenshot(path="/home/jules/verification/screenshots/verification.png")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="/home/jules/verification/videos"
        )
        page = context.new_page()
        try:
            run_cuj(page, context)
        finally:
            context.close()
            browser.close()
