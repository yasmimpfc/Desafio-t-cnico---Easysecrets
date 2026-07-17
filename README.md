# Desafio Técnico - Easysecrets

## Sobre o projeto

Este projeto foi desenvolvido como parte do desafio técnico proposto pela Easysecrets, com o objetivo de automatizar o fluxo principal da aplicação Demoblaze utilizando Playwright e TypeScript.

O fluxo automatizado contempla:

- Cadastro de usuário;
- Login;
- Adição de um produto ao carrinho;
- Remoção do produto do carrinho.

---

## Fluxo automatizado

O cenário automatizado realiza as seguintes etapas:

1. Acessa a aplicação.
2. Realiza o cadastro de um novo usuário.
3. Valida a mensagem de sucesso do cadastro.
4. Realiza o login do usuário.
5. Valida o usuário autenticado.
6. Seleciona a categoria do produto.
7. Seleciona o produto desejado.
8. Valida as informações do produto.
9. Adiciona o produto ao carrinho.
10. Valida a mensagem de sucesso ao adicionar o produto ao carrinho.
11. Acessa o carrinho.
12. Valida que o produto foi adicionado ao carrinho.
13. Remove o produto do carrinho.
14. Valida que o carrinho ficou vazio.

---

## Escolha das bibliotecas

Conforme proposto no desafio técnico, o projeto foi desenvolvido utilizando:

- Playwright;
- TypeScript;
- Node.js.

O Playwright foi utilizado para a implementação da automação dos testes end-to-end, enquanto o TypeScript foi utilizado para proporcionar maior organização, tipagem e manutenção do código.

---

## Decisões de implementação

Durante o desenvolvimento do projeto, foram adotadas as seguintes abordagens:

- Utilização do padrão Page Object Model (POM) para organização do código.
- Separação das responsabilidades em páginas específicas da aplicação.
- Utilização de uma função para geração dinâmica de usuários durante o cadastro.
- Utilização de assertions ao longo do fluxo para validação dos comportamentos esperados da aplicação.
- Organização do projeto em camadas, visando facilitar a manutenção e reutilização do código.

---

## Estrutura do projeto

O projeto foi organizado da seguinte forma:

```text
.
├── pages
│   ├── HomePage.ts
│   ├── SignUpPage.ts
│   ├── LoginPage.ts
│   ├── ProductPage.ts
│   └── CartPage.ts
│
├── tests
│   └── home.spec.ts
│
├── utils
│   └── generateUser.ts
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

### Organização das pastas

- pages: contém as ações e elementos de cada página da aplicação.
- tests: contém os cenários automatizados.
- utils: contém funções auxiliares utilizadas durante os testes.

---

## Diferenciais implementados

Durante o desenvolvimento do projeto, foram implementados os seguintes diferenciais:

- Utilização do padrão Page Object Model (POM), permitindo melhor separação das responsabilidades e maior facilidade de manutenção do código.

- Geração dinâmica de usuários para evitar conflitos durante os testes de cadastro.

- Utilização de assertions distribuídas ao longo do fluxo automatizado para validar os comportamentos esperados da aplicação.

- Organização do projeto em camadas (pages, tests e utils), visando maior legibilidade e reutilização do código.

- Utilização do relatório HTML nativo do Playwright para análise dos resultados dos testes executados.

---

## Pré-requisitos

Antes de executar o projeto, é necessário possuir instalado:

- Node.js;
- Playwright.

---

## Como executar o projeto

### Instalar as dependências

```bash
npm install
```

### Instalar os navegadores do Playwright

```bash
npx playwright install
```

### Executar os testes

```bash
npx playwright test
```

### Executar os testes em modo visual

```bash
npx playwright test --headed
```

### Visualizar o relatório HTML

```bash
npx playwright show-report
```

---

## Autor

Desenvolvido por Yasmim Ferreira