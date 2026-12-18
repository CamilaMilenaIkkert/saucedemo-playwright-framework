import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly items: Locator;
    readonly itemNames: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.items = page.locator('.cart_item');
        this.itemNames = page.locator('.inventory_item_name');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async startCheckout() {
        await this.checkoutButton.click();
    }
}