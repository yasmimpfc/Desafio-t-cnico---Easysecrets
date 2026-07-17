import { Page, expect } from "@playwright/test";

export class CartPage {

    private page: Page;


    
    private cartButtun = "#cartur";

    constructor(page: Page) {
        this.page = page;
    }

    async clicarCarrinho() {
        await this.page.locator(this.cartButtun).click();
    }

    async validarProdutoNoCarrinho(nomeProduto: string) {
        await expect(
            this.page.getByText(nomeProduto)
        ).toBeVisible();
    }

    async excluirProduto() {
        await this.page.getByText("Delete").click();
    }

    async validarCarrinhoVazio(nomeProduto: string) {
        await expect(
            this.page.getByText(nomeProduto)
        ).toHaveCount(0);
}

}