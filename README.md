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

## Tecnologias utilizadas

O projeto foi desenvolvido utilizando as tecnologias propostas no desafio técnico:

- Playwright;
- TypeScript;
- Node.js.

---

## Decisões de implementação

Durante o desenvolvimento do projeto, foram adotadas as seguintes abordagens:

- Utilização do padrão Page Object Model (POM) para organização do código;
- Separação das responsabilidades em páginas específicas da aplicação;
- Utilização de uma função para geração dinâmica de usuários durante o cadastro;
- Utilização de assertions ao longo do fluxo para validação das regras de negócio;
- Organização do projeto em camadas, visando facilitar a manutenção e reutilização do código.

---

## Estrutura do projeto

O projeto foi organizado da seguinte forma:

```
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

- pages: contém as ações e elementos de cada página da aplicação;
- tests: contém os cenários automatizados;
- utils: contém funções auxiliares utilizadas nos testes.

---

## Diferenciais implementados

Os seguintes diferenciais foram implementados durante o desenvolvimento do projeto:

- Utilização do padrão Page Object Model (POM);
- Geração dinâmica de usuários para evitar conflitos durante os testes de cadastro;
- Código organizado e reutilizável;
- Assertions distribuídas ao longo do fluxo automatizado;
- Utilização do relatório HTML nativo do Playwright.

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