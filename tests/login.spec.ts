import { test, expect } from '@playwright/test';

// Site público de demonstração, sem dados internos.
const URL_LOGIN = 'https://the-internet.herokuapp.com/login';

test.describe('Login', () => {
  test('login com credenciais válidas da demonstração', async ({ page }) => {
    await page.goto(URL_LOGIN);
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SuperSecretPassword!');
    await page.click('button[type="submit"]');
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  });

  test('login com senha inválida mostra erro', async ({ page }) => {
    await page.goto(URL_LOGIN);
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'senha-errada');
    await page.click('button[type="submit"]');
    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  });
});
