import { expect, test, type Page } from '@playwright/test';
import { openCleanApp } from './helpers/childJourney';

test.use({
  viewport: { width: 360, height: 640 },
  reducedMotion: 'reduce'
});

async function openFractions(page: Page): Promise<void> {
  await page.getByLabel('Open child navigation').click();
  await page.getByRole('button', { name: 'Open practice activities' }).click();
  await page.getByRole('button', { name: 'Open Learn About' }).click();
  await page.getByRole('button', { name: 'Learn about Fractions' }).click();
  await page.getByRole('button', { name: /Make equal shares/ }).first().click();
  await expect(page.getByRole('dialog').locator('.studio')).toBeVisible();
}

test('First Play touch discovery and next activity can be operated from the keyboard', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openCleanApp(page);
  await page.getByLabel('Open child navigation').click();
  await page.getByRole('button', { name: 'Open practice activities' }).click();
  await page.getByRole('button', { name: 'Start First Play sampler' }).click();

  const surface = page.locator('[data-first-play-mode="first_play"]');
  await expect(surface).toHaveAttribute('data-activity-id', 'first-play.touch.dog');
  expect(await page.evaluate(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);

  // Seed the first control, then traverse the sound and activity controls with Tab.
  const back = page.getByRole('button', { name: 'Back', exact: true });
  const sound = page.getByRole('button', { name: 'Turn sound off' });
  const dog = page.getByRole('button', { name: 'Dog', exact: true });
  await back.focus();
  await page.keyboard.press('Tab');
  await expect(sound).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dog).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(sound).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await expect(surface).toHaveAttribute('data-feedback', 'discovery');

  const next = page.getByRole('button', { name: 'Next activity' });
  await expect(next).toBeVisible();
  // Completing the touch target disables the focused button, so seed focus on the
  // newly available action before activating it with the keyboard.
  await next.focus();
  await page.keyboard.press('Enter');
  await expect(surface).toHaveAttribute('data-activity-id', 'first-play.touch.bell');
});

test('fractions studio mode controls are keyboard operable with visible focus and reduced motion', async ({ page }) => {
  await openCleanApp(page);
  await openFractions(page);

  const dialog = page.getByRole('dialog');
  const explore = dialog.getByRole('button', { name: 'Explore', exact: true });
  const showMe = dialog.getByRole('button', { name: 'Show me', exact: true });
  const tryIt = dialog.getByRole('button', { name: 'Try it', exact: true });

  // Seed focus, then use real keyboard navigation and activation for the controls.
  await explore.focus();
  await page.keyboard.press('Tab');
  await expect(showMe).toBeFocused();
  await expect.poll(() => showMe.evaluate((element) => {
    const style = getComputedStyle(element);
    return style.outlineStyle !== 'none' && Number.parseFloat(style.outlineWidth) >= 2;
  })).toBe(true);

  await page.keyboard.press('Enter');
  await expect(showMe).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Tab');
  await expect(tryIt).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(tryIt).toHaveAttribute('aria-pressed', 'true');

  // Reverse traversal and Space activation cover the other direction through the mode controls.
  await page.keyboard.press('Shift+Tab');
  await expect(showMe).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(explore).toBeFocused();
  await page.keyboard.press('Space');
  await expect(explore).toHaveAttribute('aria-pressed', 'true');

  // The studio's large equal-part controls are native buttons and must remain
  // usable without a pointer as well.
  const parts = dialog.getByRole('group', { name: 'Large controls for each equal part' });
  const firstPart = parts.getByRole('button', { name: 'Part 1: empty', exact: true });
  await firstPart.focus();
  await expect.poll(() => firstPart.evaluate((element) => {
    const style = getComputedStyle(element);
    return style.outlineStyle !== 'none' && Number.parseFloat(style.outlineWidth) >= 2;
  })).toBe(true);
  await page.keyboard.press('Space');
  await expect(parts.getByRole('button', { name: 'Part 1: Gold', exact: true })).toBeVisible();

  const transitionDuration = await tryIt.evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(transitionDuration.split(',').every((duration) => Number.parseFloat(duration) === 0)).toBe(true);
});

test('fractions studio keeps keyboard focus inside its modal dialog', async ({ page }) => {
  await openCleanApp(page);
  await openFractions(page);

  const dialog = page.getByRole('dialog');
  const first = dialog.getByRole('button', { name: 'Back to topic', exact: true });
  const last = dialog.getByRole('button', { name: 'Start over', exact: true });

  // A modal must not send keyboard users back to the page behind it.
  await first.focus();
  await page.keyboard.press('Shift+Tab');
  await expect(last).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(first).toBeFocused();
});
