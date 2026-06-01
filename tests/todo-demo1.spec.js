import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('Buy Groceries');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('todo-item-toggle').check();
  await page.getByTestId('todo-item-toggle').uncheck();
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('Fix TV');
  await page.getByTestId('text-input').press('Enter');
  await expect(page.getByText('Buy Groceries')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'todos' })).toBeVisible();
});