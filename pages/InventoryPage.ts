import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly items: Locator;
    readonly cartLink: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.items = page.locator('.inventory_item');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    }

    async addToCart(productSlug: string) {
        await this.page.locator(`[data-test="add-to-cart-${productSlug}"]`).click();
    }

    async removeFromCart(productSlug: string) {
        await this.page.locator(`[data-test="remove-${productSlug}"]`).click();
    }

    async openCart() {
        await this.cartLink.click();
    }
}