import { Page, expect } from "@playwright/test";

export class SignUpPage {

    private page: Page;

    private usernameInput = "#sign-username";
    private passwordInput = "#sign-password";
    private signUpButton = 'button[onclick="register()"]';
    

    constructor(page: Page) {
        this.page = page;
    }

    async realizarCadastro(
        username: string,
        password: string,
        mensagemEsperada:string) {

        
        await this.page.locator(this.usernameInput).fill(username);

       
        await this.page.locator(this.passwordInput).fill(password);

        this.page.once("dialog", async (dialog) => {

            const mensagem = dialog.message();

            expect(mensagem).toBe(mensagemEsperada);

            await dialog.accept();


        });

       
        await this.page.locator(this.signUpButton).click();

    }
}