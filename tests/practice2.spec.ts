import { test, expect, Frame } from '@playwright/test';

test('Count frames', async ({ page }) => {
  await page.goto('https://www.playwrightautomation.com/practice.html#section-frame-counting');

  await expect(page.locator('#travel-dashboard iframe')).toHaveCount(2);
  await expect(page.getByTestId('frame-count-total')).toHaveText('2');

  const named: (Frame | null)[] = [
    page.frame({ name: 'flight-status' }),
    page.frame({ name: 'hotel-availability' }),
  ];
  named.forEach((f) => expect(f).not.toBeNull());

  const frames = page.frames();
  console.log('Total frames:', frames.length);
});



test('Handle new tab', async ({ page, context }) => {
  await page.goto('https://www.playwrightautomation.com/practice.html');

  const newTabPromise = context.waitForEvent('page');
  await page.getByRole('button', {name: 'Open Playwright Docs'}).click();

  const newTab = await newTabPromise;
  await newTab.waitForLoadState();

  console.log('New tab URL:', newTab.url());
  await expect(newTab).toHaveURL(/playwright/);
  await newTab.close();

});


test('Handle dialogs', async ({ page }) => {
  await page.goto('https://www.playwrightautomation.com/practice.html');

  const alertPromise = page.waitForEvent('dialog');
  await page.getByTestId('btn-simple-alert').click();

  const alert = await alertPromise;
  console.log(alert.message());
  await alert.accept();


  const confirmPromise = page.waitForEvent('dialog');
  await page.getByTestId('btn-confirmation-alert').click();

  const confirm = await confirmPromise;
  await confirm.accept();

  
  const promptPromise = page.waitForEvent('dialog');
  await page.getByTestId('btn-prompt-alert').click();

  const prompt = await promptPromise;
  await prompt.accept('Ravi');

});


test('Handle file download', async ({ page }, testInfo) => {
  await page.goto('https://www.playwrightautomation.com/practice.html');

  const downloadPromise = page.waitForEvent('download');
  await page.getByTestId('btn-download-pdf').click();

  const download = await downloadPromise;
  console.log('Downloaded file:', download.suggestedFilename());

  const filePath = testInfo.outputPath(download.suggestedFilename());
  await download.saveAs(filePath);

  console.log('Saved at:', filePath);

});