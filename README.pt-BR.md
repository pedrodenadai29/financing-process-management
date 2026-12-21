# Gestão de Processos de Financiamento

![JavaScript](https://img.shields.io/badge/JavaScript-16324F?style=flat-square) ![HTML](https://img.shields.io/badge/HTML-096B66?style=flat-square) ![localStorage](https://img.shields.io/badge/localStorage-365B89?style=flat-square)

**Demonstração:** Protótipo web local; configure credenciais fictícias e utilize registros de exemplo.

[English](README.md) · [GitHub Actions](https://github.com/pedrodenadai29/financing-process-management/actions)

## Visão geral

Aplicação web local para registrar e acompanhar processos de financiamento de vendas, com foco em Finame, Leasing e CDC, documentos associados e visão gerencial da carteira.

## Exemplo ilustrativo

Uma venda pode envolver várias notas. Para explicar uma diferença na carteira, compare os documentos do mesmo processo antes de somar valores.

| Situação | Como interpretar |
| --- | --- |
| Processo de R$ 80.000 | Confira a modalidade e o banco responsável. |
| Notas de R$ 30.000 e R$ 40.000 | Os R$ 10.000 de diferença pedem conferência documental. O valor isolado não comprova atraso. |

## Demonstração visual

![Prévia de Gestão de Processos de Financiamento](https://raw.githubusercontent.com/pedrodenadai29/pedrodenadai29/f6f7206f326c75eed7453d5fefc416accbfad204/docs/previews/processo-financiamento.jpg)

## Como acompanhar uma venda financiada?

1. Cadastre cliente, banco, modalidade, valor e responsável. Use os filtros para localizar, por exemplo, a carteira de operações de leasing de um banco.
2. Abra o processo, consulte as movimentações e confira as notas fiscais vinculadas antes de atualizar a situação.
3. Use a carteira para acompanhar os processos em aberto e o relatório de faturamento para conferir as notas. O valor solicitado e o faturado podem pertencer a momentos diferentes.

## Fluxo de trabalho

```mermaid
flowchart TD
    A["Processo"] --> B["Movimentações"]
    A --> C["Notas fiscais"]
    B --> D["Carteira"]
    C --> E["Faturamento"]
```

**Para explorar o código** · [index.html](index.html)

## Funcionalidades

- Cadastro, edição, pesquisa, filtros, ordenação e paginação da carteira.
- Acompanhamento do ciclo por situação e histórico de movimentações.
- Inclusão, consulta, edição e exclusão de notas fiscais associadas.
- Registro de dados de cliente, banco, responsável, valores, datas, PAC e condições de envio.
- Relatório gerencial de carteira, faturamento e vendas financiadas.
- Exportação CSV, impressão e tema claro/escuro.

## Tecnologias e arquitetura

HTML5, CSS3 e JavaScript puro. Persistência local em localStorage. Lucide e fontes Satoshi/Inter são carregados por CDN. Não há backend ou banco centralizado nesta baseline.

## Requisitos e execução

Requer navegador moderno. Copie `config.example.js` para `config.js` e configure credenciais locais de demonstração. No Windows, execute `iniciar-servidor-facchini-multissistemas.bat`; alternativamente, com Python 3 instalado, execute na pasta do projeto:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Configuração de acesso

Os valores fixos de usuário/senha da origem foram removidos e externalizados para `config.js`, ignorado pelo Git. A autenticação permanece no navegador; credenciais no cliente podem ser inspecionadas e não constituem autenticação segura.

## Dados, segurança e limitações

Processos, históricos e anexos ficam no localStorage do navegador e não são sincronizados entre usuários/dispositivos. Não utilize este protótipo para dados financeiros reais ou como sistema multiusuário corporativo sem backend, autenticação/autorização no servidor, persistência compartilhada, auditoria e backup. A imagem de relatório gerencial potencialmente contendo valores financeiros permanece fora do repositório.

## Testes e documentação

Consulte `PROJECT_CONTEXT.md`, `CHANGELOG.md` e `docs/ASSETS_EXTERNOS.md`, quando aplicável. A validação em ambiente corporativo deve ser registrada separadamente.

## Estrutura principal

- `index.html`: formulários, painéis e modais.
- `style.css`: identidade visual e responsividade.
- `script.js`: processos, status, notas fiscais, relatórios e persistência.
- `config.example.js`: modelo de configuração.
- `fundo.jpg`: recurso visual.
- `Processo Financimento.docx`: documento de referência.
