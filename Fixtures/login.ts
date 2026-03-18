import { test as base } from '@playwright/test';
//import { LoginPage }     from '../pages/loginPage';
 

type Fixtures = {
  loginPage:    LoginPage;
  loggedInPage: LoginPage;
};
 
export const test = base.extend<Fixtures>({
 
  loginPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.goto();
    await use(login);
  },
 
  loggedInPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await use(login);
  },
 
});
 
export { expect } from '@playwright/test';
 