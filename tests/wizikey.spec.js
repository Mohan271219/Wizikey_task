const { test, expect } = require('@playwright/test');

test('Wizikey Page', async ({ page }) => {
  await page.goto('https://wizikey.com/media/search')
  await page.locator("//span[text()='Product']").click()
  await page.locator("//p[text()='Trends']").click()
  const text = await page.locator("//div[text()='Introducing Trends at Wizikey to']")
  await expect(text).toBeVisible()
  

  await page.locator("//span[text()='Product']").click()
  await page.locator("//p[text()='Engage']").click()
  const EngageText = await page.locator("//div[text()='Introducing Engage at Wizikey for an']")
  await expect(EngageText).toBeVisible()

  await page.locator("//span[text()='Product']").click()
  await page.locator("//p[text()='Smart Alerts']").click()
  const SmartAlert = await page.locator("//div[text()='Save Yourself from Drowning in ']")
  await expect(SmartAlert).toBeVisible()

  await page.locator("//span[text()='Product']").click()
  await page.locator("//p[text()='Wizikey AI Labs']").click()
  const AILabs = await page.locator("//div[text()='Unleash the Power of AI: ']")
  await expect(AILabs ).toBeVisible()

  await page.locator("//span[text()='Product']").click()
  await page.locator("//p[text()='Spotlight']").click()
  const Spotlight = await page.locator("//div[text()='Unlocking Extra Power: ']")
  await expect(Spotlight).toBeVisible()

  await page.locator("//span[text()='Product']").click()
  await page.locator("//p[text()='Media Monitoring']").click()
  const MediaMonitoring = await page.locator("//span[text()='Media Monitoring']")
  await expect(MediaMonitoring).toBeVisible()

  await page.locator("//span[text()='Product']").click()
  await page.locator("//p[text()='SEBI MPM Alerts']").click()

  
  await page.locator("//span[text()='Product']").click()
  await page.locator("//p[text()='Wizikey MCP Server']").click()
  const MCPServer = await page.locator("//span[text()='MCP Server']")
  await expect(MCPServer).toBeVisible()

  
})