# PROJECT_CONTEXT — Gestão de Processos de Financiamento

## Baseline

- Fonte: pasta `facchini-processo-financiamento` de PROJETOS DIGITAIS.
- Repositório: `pedrodenadai29/processo-financiamento`.
- Stack: HTML, CSS e JavaScript.
- Persistência: `localStorage` do navegador.

## Finalidade

Registrar e acompanhar processos de financiamento de vendas, principalmente Finame, Leasing e CDC, incluindo dados de cliente, banco, valores, datas, PAC, situação, histórico e notas fiscais.

## Arquitetura

- `index.html`: estrutura da aplicação, formulários, tabelas e modais.
- `style.css`: apresentação visual e temas.
- `script.js`: autenticação local, estado de tela, cadastro, edição, filtros, status, notas fiscais, relatório e persistência.
- `config.js`: credenciais locais de demonstração, ignoradas pelo Git.
- `config.example.js`: modelo sem credenciais.
- `Processo Financimento.docx`: documento de referência recebido.
- `fundo.jpg`: recurso visual.
- `iniciar-servidor-facchini-multissistemas.bat`: inicializador Windows.

## Fluxo funcional

1. Login local.
2. Consulta e filtragem da carteira de processos.
3. Cadastro ou edição de processo.
4. Atualização da situação e registro no histórico.
5. Inclusão e gestão de notas fiscais anexadas.
6. Consulta e exportação do relatório gerencial.

## Persistência e segurança

Os registros são armazenados no localStorage. Não existe API ou banco centralizado identificado nesta baseline. O login é validado no navegador e não constitui controle de acesso seguro: credenciais cliente podem ser inspecionadas. A aplicação não deve ser utilizada como sistema multiusuário ou como repositório oficial de dados financeiros sem backend, autenticação/autorização no servidor, persistência centralizada e auditoria.

## Tratamento de segurança nesta importação

- Credenciais fixas `admin/1234` removidas de `script.js`.
- Credenciais passaram a ser lidas de `config.js`, não versionado.
- Incluído `config.example.js` com campos vazios.
- Scripts injetados do Check Point Zero Phishing, nonce e chave de integração corporativa removidos do HTML. São elementos de inspeção do navegador/rede corporativa, não parte da aplicação.
- Imagem `Relatório Diretoria.webp` não incluída por poder conter dados financeiros gerenciais.

## Revisão pública de 2026-12-13

A versão atual usa exemplos sintéticos e configuração local nos pontos alterados; relatórios operacionais removidos conforme as limitações documentadas no README.md. SECURITY.md descreve o canal de relato. Os commits antigos não foram reescritos.
