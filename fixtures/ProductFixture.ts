import { test as base, expect } from '@playwright/test';

type ProductFixture = {
    addProduct: (productName: string) => Promise<void>;
};

export const test = base.extend<ProductFixture>({

    addProduct: async ({ page }, use) => {

        await use(async (productName: string) => {

            const product = page.locator('.inventory_item')
                .filter({ hasText: productName });

            await product.getByRole('button', {
                name: 'Add to cart'
            }).click();

        });
    }

});

export { expect };
