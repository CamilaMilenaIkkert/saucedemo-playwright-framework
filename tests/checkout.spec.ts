import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Carrito y checkout', () => {
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('agregar productos actualiza el contador del carrito', async () => {
        await inventoryPage.addToCart('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');

        await inventoryPage.addToCart('sauce-labs-bike-light');
        await expect(inventoryPage.cartBadge).toHaveText('2');
    });

    test('el carrito muestra los productos agregados', async () => {
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.addToCart('sauce-labs-bike-light');
        await inventoryPage.openCart();

        await expect(cartPage.items).toHaveCount(2);
        await expect(cartPage.itemNames).toHaveText([
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
        ]);
    });

    test('quitar un producto lo elimina del contador', async () => {
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.removeFromCart('sauce-labs-backpack');

        await expect(inventoryPage.cartBadge).toHaveCount(0);
    });

    test('compra completa de punta a punta', async ({ page }) => {
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.openCart();
        await cartPage.startCheckout();
        await checkoutPage.fillInformation('Camila', 'Ikkert', '2000');
        await checkoutPage.finish();

        await expect(page).toHaveURL(/checkout-complete/);
        await expect(checkoutPage.confirmationHeader).toHaveText(
            'Thank you for your order!'
        );
    });

    test('checkout sin nombre muestra error', async () => {
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.openCart();
        await cartPage.startCheckout();
        await checkoutPage.fillInformation('', 'Ikkert', '2000');

        await expect(checkoutPage.errorMessage).toContainText(
            'First Name is required'
        );
    });

    test('no debería permitir checkout con el carrito vacío', async ({ page }) => {
        test.fail(true, 'Bug conocido: SauceDemo permite checkout con carrito vacío');

        await inventoryPage.openCart();
        await cartPage.startCheckout();

        await expect(page).not.toHaveURL(/checkout-step-one/);
    });

    test('checkout sin codigo postal', async () => {
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.openCart();
        await cartPage.startCheckout();
        await checkoutPage.fillInformation('Camila', 'Ikkert', '');

        await expect(checkoutPage.errorMessage).toContainText(
            'Postal Code is required'
        );
    })

    test('checkout apellido', async () => {
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.openCart();
        await cartPage.startCheckout();
        await checkoutPage.fillInformation('Camila', '', '2000');

        await expect(checkoutPage.errorMessage).toContainText(
            'Last Name is required'
        );
    })
});