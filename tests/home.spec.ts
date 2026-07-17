import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SignUpPage } from "../pages/SignUpPage";
import { generateUser } from "../utils/generateUser";
import { LoginPage } from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";

test( "Deve realizar o fluxo completo de cadastro, login, adição e remoção de produto do carrinho", async ({ page }) => {

    const homePage = new HomePage(page);
    const signUpPage = new SignUpPage(page);
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    const username = generateUser();
    const password = "123456f";
    const mensagemEsperada = "Sign up successful.";
    const categoriaProduto = "phone";
    const nomeProduto = "Samsung galaxy s6";
    const mensagemCarrinho = "Product added.";

    await homePage.acessarHome();

    await homePage.clicarSignUp();

    await signUpPage.realizarCadastro(
        username,
        password,
        mensagemEsperada
    );

    await homePage.clicarLogin();

    await loginPage.realizarLogin(
        username,
        password
    );

    await homePage.selecionarCategoria(categoriaProduto);

    await homePage.selecionarProduto(nomeProduto);

    await productPage.validarNomeDoProduto(nomeProduto);

    await productPage.validarPrecoDoProduto();

    await productPage.adicionarAoCarrinho(
        mensagemCarrinho    
    );
    await cartPage.clicarCarrinho();

    await cartPage.validarProdutoNoCarrinho(
    nomeProduto
);

    await cartPage.excluirProduto();

    await cartPage.validarCarrinhoVazio(
    nomeProduto
);

});