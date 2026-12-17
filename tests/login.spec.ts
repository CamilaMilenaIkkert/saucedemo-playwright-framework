import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Login en SauceDemo', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('login exitoso con usuario válido', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('login falla con usuario vacío', async () =>{
    await loginPage.login('', 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText(
      'Username is required'
    );
  });

    test('login falla con contraseña vacía', async () =>{
    await loginPage.login('satndar_user', '');
    await expect(loginPage.errorMessage).toContainText(
      'Password is required'
    );
  });

  test('login falla con contraseña incorrecta', async () => {
    await loginPage.login('standard_user', 'clave_incorrecta');

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match'
    );
  });

  test('usuario bloqueado no puede ingresar', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.errorMessage).toContainText('locked out');
  });
});