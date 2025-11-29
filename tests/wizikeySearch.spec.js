const { test, expect } = require('@playwright/test');

test('Page loads and displays reporters list', async ({ page }) => {
  await page.goto("https://wizikey.com/media/search")
 
  const search = page.locator('input[placeholder*="Type any keyword"]');
  await search.fill('finance');
  await search.press('Enter');
  await page.locator("//select[@class='css-n5a0mv']").selectOption("by name");
  await page.locator("//div[text()='Publications']").click()

  const Publications = page.locator("//div[@class='css-vthek3 e1sjx0fm2']");
  const count = await Publications.count();
  console.log("Total items:", count);

  for (let i = 0; i < count; i++) {
    const checkbox = Publications.nth(i);
    await checkbox.click();
          
  }
  })
