import { Page, expect } from "@playwright/test";

export class ProductPage {

    private page: Page;

    private productName = ".name";
    private productPrice = ".price-container";
    private addToCartButton = ".btn.btn-success.btn-lg";

    constructor(page: Page) {
        this.page = page;
    }

    async validarNomeDoProduto(nomeProduto: string) {
        await expect(
            this.page.locator(this.productName)
        ).toHaveText(nomeProduto);
    }

    async validarPrecoDoProduto() {
        await expect(
            this.page.locator(this.productPrice)
        ).toBeVisible();
    }

    async adicionarAoCarrinho(mensagemEsperada: string) {

        this.page.once("dialog", async (dialog) => {

            const mensagem = dialog.message();

            expect(mensagem).toBe(mensagemEsperada);

            await dialog.accept();

        });

        await this.page.locator(this.addToCartButton).click();
    }

}