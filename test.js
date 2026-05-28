const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));
  try {
    await page.goto('file://d:/project/index.html', {waitUntil: 'networkidle0'});
    console.log('Page loaded');
    
    // Test clicking a tab
    await page.evaluate(() => {
      if (typeof switchTab === 'function') switchTab('chat');
    });
    console.log('Tab switched to chat');
    
    await browser.close();
  } catch (e) {
    console.log("Error:", e);
    await browser.close();
  }
})();
