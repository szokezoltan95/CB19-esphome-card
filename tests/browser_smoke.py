"""Optional Chromium smoke test with simulated Home Assistant data.
Run after npm run build: pip install playwright; playwright install chromium;
python tests/browser_smoke.py (or set CHROMIUM_EXECUTABLE for an existing browser).
"""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"), headless=True,
                               args=["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"])
    page = browser.new_page(viewport={"width": 1000, "height": 1200})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    def resource(route):
        path = route.request.url.split("http://cb19.test/",1)[1]
        if path not in ("tests/browser.html", "dist/cb19-esphome-card.js"):
            route.abort()
            return
        route.fulfill(path=root/path, content_type="text/html" if path.endswith(".html") else "application/javascript")
    page.route("http://cb19.test/**", resource)
    page.goto("http://cb19.test/tests/browser.html")
    page.wait_for_function("window.fixture !== undefined")
    page.locator("#cb19-device").select_option("front")
    page.wait_for_function("window.current.device_id === 'front'")
    assert page.locator("cb19-esphome-card-editor .status").first.inner_text().startswith("17 / 17")
    page.locator("summary").filter(has_text="Gate graphics").click()
    page.locator("#field-ui-graphic-post_style").select_option("3")
    page.locator("#field-ui-graphic-wing_style").select_option("1")
    page.wait_for_function("window.current.ui.graphic.post_style === 'masonry' && window.current.ui.graphic.wing_style === 'horizontal'")
    page.locator("#field-ui-graphic-wing_color").fill("#334455")
    page.locator("#field-ui-graphic-wing_color").press("Tab")
    page.wait_for_function("window.current.ui.graphic.wing_color === '#334455'")
    page.locator("#graphic-position").select_option("pedestrian")
    page.wait_for_timeout(200)
    assert "scaleX(0.035)" in page.locator("cb19-esphome-card-editor #left-wing-group").get_attribute("style")
    assert "scaleX(1)" in page.locator("cb19-esphome-card-editor #right-wing-group").get_attribute("style")
    assert page.locator("cb19-esphome-card button.open").is_disabled()
    page.evaluate("window.fixture.card.shadowRoot.querySelector('button.open').click()")
    assert page.evaluate("window.fixture.calls.length")==0
    page.evaluate("window.fixture.card.preview=false")
    page.wait_for_timeout(100)
    assert not page.locator("cb19-esphome-card button.open").is_disabled()
    page.locator("cb19-esphome-card button.open").click()
    assert page.evaluate("window.fixture.calls[0][2].entity_id")=="button.front_open"
    page.locator("#cb19-device").select_option("rear")
    page.wait_for_function("window.current.device_id === 'rear'")
    assert page.evaluate("window.current.entities.open_button")=="button.rear_open"
    assert page.evaluate("window.current.ui.graphic.wing_style")=="horizontal"
    page.locator("#field-ui-view_mode").select_option("1")
    page.wait_for_function("window.current.ui.view_mode === 'text'")
    assert page.locator("cb19-esphome-card .text-panel .settings-btn").count()==1
    page.locator("summary").filter(has_text="Settings button").click()
    page.locator("#field-ui-header-settings_button_position").select_option("2")
    page.wait_for_function("window.current.ui.header.settings_button_position === 'none'")
    assert page.locator("cb19-esphome-card .settings-btn").count()==0
    page.locator("#field-ui-view_mode").select_option("2")
    page.wait_for_function("window.current.ui.view_mode === 'hybrid'")
    assert page.locator("cb19-esphome-card .text-panel").count()==1
    assert page.locator("cb19-esphome-card .gate-svg").count()==1
    if os.environ.get("CB19_SCREENSHOT"):
        page.screenshot(path=os.environ["CB19_SCREENSHOT"],full_page=True)
    assert not errors, errors
    print("PASS: browser discovery, device switch, preview style/colors/pedestrian animation, service guard, text/hybrid/settings")
    browser.close()
