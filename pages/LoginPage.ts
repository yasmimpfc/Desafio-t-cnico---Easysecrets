import { Page, expect } from "@playwright/test";

export class LoginPage {

    private page: Page;

    private usernameInput = "#loginusername";
    private passwordInput = "#loginpassword";
    private loginButton = 'button[onclick="logIn()"]';
    private welcomeUser = "#nameofuser";

    constructor(page: Page) {
        this.page = page;
    }

    async realizarLogin(username: string, password: string) {

        await this.page.locator(this.usernameInput).fill(username);

        
        await this.page.locator(this.passwordInput).fill(password);

        
        await this.page.locator(this.loginButton).click();

        
        await expect(
            this.page.locator(this.welcomeUser)
        ).toHaveText(`Welcome ${username}`);

    }
}