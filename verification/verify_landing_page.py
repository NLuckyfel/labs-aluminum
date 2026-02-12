from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        try:
            # Wait for the server to be ready
            time.sleep(5)

            page.goto("http://localhost:5173")
            # Wait for the hero section to load
            page.wait_for_selector("h1")

            # Wait a bit more for images to load
            time.sleep(2)

            # Take a full page screenshot
            page.screenshot(path="verification/landing_page.png", full_page=True)
            print("Screenshot saved to verification/landing_page.png")
        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
