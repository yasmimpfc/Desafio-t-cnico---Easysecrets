import { Page } from "@playwright/test";

export class HomePage {

    private page: Page;
    private loginButton = "#login2";

    constructor(page: Page) {
        this.page = page;
    }

    async acessarHome(){
        await this.page
        .goto("https://www.demoblaze.com"); 
    }

    async clicarSignUp() {
        await this.page
        .locator('#signin2').click();
    }

    async clicarLogin() {
        await this.page
        .locator(this.loginButton).click();
    }

    async selecionarCategoria(categoria: string) {
    await this.page
        .locator(`a[onclick="byCat('${categoria}')"]`)
        .click();
    }

    async selecionarProduto(nomeProduto: string){
         await this.page
         .getByRole("link", {name: nomeProduto})
         .click();
         
    }

}
