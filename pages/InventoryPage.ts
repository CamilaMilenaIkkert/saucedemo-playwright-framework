import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly items: Locator;

    constructor(page: Page) {
        this.page = page;
        this.items = page.locator('.inventory_item');
    }
}