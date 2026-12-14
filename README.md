# Automação com Playwright — exemplos de QA

Exemplos públicos de automação de testes com Playwright, do jeito que eu trabalho: caso de teste bem escrito primeiro, ferramenta depois.

Uso um site público de demonstração (The Internet), sem nenhum dado interno ou de cliente.

## Cenários

- Login com credenciais válidas da página de demonstração
- Login com senha inválida, validando a mensagem de erro

## Como rodar

```bash
npm install
npx playwright install
npx playwright test
```

## O que eu aprendi automatizando

Automação boa começa com um caso de teste bom. Ferramenta nenhuma salva cenário mal escrito. Eu automatizo o que se repete, regressão e cenários críticos, e deixo o teste manual para o que precisa de olho humano.

---

Automatizar o repetitivo. Testar o que importa.
