// tests/auth.setup.js
import { test as setup, expect } from '@playwright/test';
import Login from '../login_POM/login.page';
import testdata from '../testData.json';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authentication', async ({ page }) => {
  const url = testdata.url;
  const username = testdata.username;
  const password = testdata.password;
  
  const login = new Login(page);
  await page.goto(url);
  await login.login(username, password);
 //
 //  await page.pause()
  await expect(page).toHaveURL(/amazon/);
  await page.context().storageState({ path: authFile });
});