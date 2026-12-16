# Automation Exercise — Playwright & TypeScript Test Automation Portfolio

[![Playwright Tests](https://github.com/RicardoJustino/automationexercise-test-aut/actions/workflows/playwright.yml/badge.svg)](https://github.com/RicardoJustino/automationexercise-test-aut/actions/workflows/playwright.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-E2E%20%26%20API-2EAD33?logo=playwright&logoColor=white)

Suíte de automação de testes **End-to-End (UI)** e **Contrato de API** desenvolvida com **Playwright** e **TypeScript**, tendo como aplicação alvo o [Automation Exercise](https://automationexercise.com).

O projeto foi arquitetado como um **portfólio de engenharia de qualidade**, aplicando padrões escaláveis utilizados em projetos reais: **Page Object Model (POM)**, **Componentização de UI**, **Fixtures Modulares compostas via `mergeTests`**, **Data Factories isoladas via API** e **Integração Contínua com GitHub Actions**.

---

## 🎯 Principais Decisões Arquiteturais

- **Abordagem Híbrida (API + UI):** Em vez de preencher formulários extensos pela interface antes de cada cenário autenticado, o ciclo de vida do usuário (`setup` e `teardown`) é gerenciado via API (`POST /api/createAccount` e `DELETE /api/deleteAccount`), garantindo isolamento entre testes e velocidade de execução.
- **Composição Modular de Fixtures (`mergeTests`):** As responsabilidades são divididas por domínio (`auth.fixture.ts` para massa de dados/ciclo de vida e `pages.fixture.ts` para injeção de Page Objects) e unificadas em `fixtures/index.ts`, eliminando _boilerplate_ (`new Page(...)`) nos arquivos de teste.
- **Page Object Model + UI Components:** Elementos compartilhados entre múltiplas páginas (como a barra de navegação e status de autenticação em `HeaderComponent.ts`) são isolados em componentes reutilizáveis.
- **Resiliência contra Ambiente Público:**
  - Execução sequencial (`workers: 1`) configurada para evitar contenção e _rate limiting_ no ambiente público compartilhado.
  - Tratamento defensivo no _teardown_ da fixture de usuário para evitar falsos negativos caso o endpoint externo de limpeza retorne indisponibilidade temporária (`HTTP 503`).
  - Validação dupla em contratos de API: verificação tanto do status HTTP de transporte quanto do campo `responseCode` e `message` retornados no payload JSON.
- **CI/CD Otimizado:** Pipeline no GitHub Actions configurado para disparar exclusivamente em eventos de `pull_request` para a branch `main`, evitando execuções duplicadas no momento do _merge_ e armazenando relatórios HTML e _traces_ como artefatos.

---

## 🗂️ Estrutura do Projeto

```text
automationexercise-test-aut/
├── .github/
│   └── workflows/
│       └── playwright.yml            # Pipeline de CI acionado em Pull Requests para main
├── fixtures/
│   ├── index.ts                      # Ponto único de composição via mergeTests(authTest, pagesTest)
│   ├── auth.fixture.ts               # Fixture de ciclo de vida de usuário (setup/teardown via API)
│   └── pages.fixture.ts              # Injeção automática dos Page Objects nos testes
├── pages/
│   ├── components/
│   │   └── HeaderComponent.ts        # Componente compartilhado de cabeçalho e sessão
│   ├── HomePage.ts                   # Page Object da Home e assinatura de Newsletter
│   ├── LoginPage.ts                  # Page Object de autenticação (Login / Logout)
│   ├── ProductsPage.ts               # Page Object de catálogo, busca e adição ao carrinho
│   └── CartPage.ts                   # Page Object de validação e remoção de itens no carrinho
├── test-data/
│   └── users.factory.ts              # Factory de geração dinâmica e chamadas HTTP de usuário
├── tests/
│   ├── api/
│   │   └── products.spec.ts          # Testes de contrato de API (GET/POST productsList e searchProduct)
│   └── ui/
│       ├── newsletter.spec.ts        # Cenários de assinatura de newsletter
│       ├── login.spec.ts             # Cenários de login, logout e credenciais inválidas
│       └── cart.spec.ts              # Cenários E2E de busca, adição e remoção no carrinho
├── playwright.config.ts              # Configurações globais, timeouts, workers e evidências
├── tsconfig.json                     # Configuração do compilador TypeScript
└── package.json                      # Dependências e scripts de execução
```

---

## 🧪 Cobertura de Testes

### API Contract Tests (`tests/api/products.spec.ts`)

- `GET /api/productsList` — Valida status HTTP `200`, `responseCode: 200` e estrutura completa do objeto de produto (`id`, `name`, `price`, `brand`, `category`).
- `POST /api/productsList` — Valida rejeição de método não suportado (`responseCode: 405` e mensagem de erro).
- `POST /api/searchProduct` — Valida filtragem de produtos por termo de busca.
- `POST /api/searchProduct` (negativo) — Valida retorno de erro `400` quando o parâmetro obrigatório `search_product` não é enviado.

### End-to-End UI Tests (`tests/ui/`)

- **Newsletter (`newsletter.spec.ts`):** Assinatura com e-mail válido dinâmico e feedback visual de sucesso.
- **Autenticação (`login.spec.ts`):** Login com usuário isolado provisionado via API, logout com redirecionamento para `/login` e validação de erro ao informar senha incorreta.
- **Carrinho (`cart.spec.ts`):** Adição de produto pela vitrine, busca combinada com adição ao carrinho e remoção de item validando o estado de carrinho vazio.

---

## 🚀 Como Executar Localmente

### Pré-requisitos

- **Node.js** 20+ (LTS)
- **npm** 10+

### Instalação

```bash
git clone https://github.com/RicardoJustino/automationexercise-test-aut.git
cd automationexercise-test-aut
npm install
npx playwright install --with-deps chromium
```

### Comandos Disponíveis

| Comando               | Descrição                                          |
| :-------------------- | :------------------------------------------------- |
| `npm test`            | Executa toda a suíte (API + UI) em modo _headless_ |
| `npm run test:api`    | Executa apenas os testes de contrato de API        |
| `npm run test:ui`     | Executa apenas os testes End-to-End de interface   |
| `npm run test:headed` | Executa os testes abrindo a janela do navegador    |
| `npm run report`      | Abre o relatório HTML da última execução           |

---

## 📊 Evidências e Observabilidade

O projeto está configurado no `playwright.config.ts` para capturar evidências automaticamente em caso de falha, facilitando o diagnóstico rápido tanto localmente quanto no CI:

- **Trace Viewer:** `on-first-retry` (permite inspecionar linha do tempo, snapshots do DOM, rede e console).
- **Screenshots:** `only-on-failure`
- **Vídeo:** `retain-on-failure`
- **Relatório HTML:** Publicado automaticamente como artefato no **GitHub Actions** a cada execução de Pull Request.

---

## 👨‍💻 Autor

**Ricardo Justino Alves**  
Quality Assurance & Test Automation Engineer  
[GitHub](https://github.com/RicardoJustino)
