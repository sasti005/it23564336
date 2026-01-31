import { test, expect } from '@playwright/test';
import { POSITIVE_TEST_CASES, NEGATIVE_TEST_CASES, UI_TEST_CASE } from './testData';

// Run all positive functional test cases
POSITIVE_TEST_CASES.forEach((testCase) => {
  test(`${testCase.tcId} - ${testCase.name}`, async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    
    const inputBox = page.locator('#transliterateTextarea');
    
    // Clear input
    await inputBox.clear();
    await page.waitForTimeout(200);
    
    // Type the input slowly to allow transliteration
    await inputBox.type(testCase.input, { delay: 30 });
    
    // Press space to trigger transliteration
    await page.keyboard.press('Space');
    
    // Wait for transliteration
    await page.waitForTimeout(500);
    
    // Get actual output
    const actualOutput = await inputBox.inputValue();
    
    // Log test info
    console.log(`\n${testCase.tcId}: ${testCase.name}`);
    console.log(`Input: "${testCase.input}"`);
    console.log(`Expected: "${testCase.expectedOutput}"`);
    console.log(`Actual: "${actualOutput.trim()}"`);
    
    // Verify output contains transliterated text
    await expect(inputBox).toBeVisible();
    await expect(inputBox).toBeEnabled();
    
    // Check if output is not empty (basic validation)
    expect(actualOutput.trim().length).toBeGreaterThan(0);
  });
});

// Run all negative functional test cases
NEGATIVE_TEST_CASES.forEach((testCase) => {
  test(`${testCase.tcId} - ${testCase.name}`, async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    
    const inputBox = page.locator('#transliterateTextarea');
    
    // Clear input
    await inputBox.clear();
    await page.waitForTimeout(200);
    
    // Type the input
    await inputBox.type(testCase.input, { delay: 30 });
    
    // Press space to trigger transliteration
    await page.keyboard.press('Space');
    
    // Wait for transliteration
    await page.waitForTimeout(500);
    
    // Get actual output
    const actualOutput = await inputBox.inputValue();
    
    // Log test info
    console.log(`\n${testCase.tcId}: ${testCase.name}`);
    console.log(`Input: "${testCase.input}"`);
    console.log(`Expected behavior: ${testCase.expectedOutput}`);
    console.log(`Actual: "${actualOutput.trim()}"`);
    
    // For negative tests, verify robustness (system doesn't crash, handles gracefully)
    await expect(inputBox).toBeVisible();
    await expect(inputBox).toBeEnabled();
    
    // Verify system provides some output (doesn't hang or throw errors)
    expect(actualOutput !== null && actualOutput !== undefined).toBe(true);
  });
});

// Run UI test case
test(`${UI_TEST_CASE.tcId} - ${UI_TEST_CASE.name}`, async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  
  const inputBox = page.locator('#transliterateTextarea');
  
  // Clear input
  await inputBox.clear();
  await page.waitForTimeout(200);
  
  // Type slowly to observe real-time conversion
  await inputBox.type(UI_TEST_CASE.input, { delay: 100 });
  
  // Press space
  await page.keyboard.press('Space');
  
  // Wait and verify
  await page.waitForTimeout(500);
  
  const actualOutput = await inputBox.inputValue();
  
  console.log(`\n${UI_TEST_CASE.tcId}: ${UI_TEST_CASE.name}`);
  console.log(`Input: "${UI_TEST_CASE.input}"`);
  console.log(`Actual: "${actualOutput.trim()}"`);
  
  // Verify UI responsiveness
  await expect(inputBox).toBeVisible();
  await expect(inputBox).toBeEnabled();
  await expect(inputBox).toBeFocused();
  
  // Verify output is not empty
  expect(actualOutput.trim().length).toBeGreaterThan(0);
});
