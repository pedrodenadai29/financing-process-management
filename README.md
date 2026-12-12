# Gestão de Processos de Financiamento

Aplicação web local para registrar e acompanhar processos de financiamento de vendas, com foco nos produtos **Finame, Leasing e CDC**, documentos associados e visão gerencial da carteira.

## Funcionalidades

- Cadastro e edição de processos.
- Consulta, pesquisa, filtros, ordenação e paginação da carteira.
- Acompanhamento do ciclo do processo por situação.
- Histórico de movimentações e alterações.
- Inclusão, consulta, edição e exclusão de notas fiscais anexadas aos processos.
- Registro de dados de cliente, banco, responsável, valores, datas, PAC e condições de envio.
- Relatório gerencial da carteira, faturamento e vendas financiadas.
- Exportação de relatório em CSV e impressão.
- Tema claro/escuro.

## Tecnologias

- HTML5, CSS3 e JavaScript puro.
- Persistência local por `localStorage`.
- Lucide para ícones, carregado por CDN.
- Fontes Satoshi e Inter, carregadas por CDN.

## Executar localmente

1. Extraia todos os arquivos para uma pasta.
2. Copie `config.example.js` para `config.js` e informe as credenciais locais de demonstração.
3. Execute `iniciar-servidor-facchini-multissistemas.bat` no Windows ou inicie um servidor estático.
4. Acesse o endereço local apresentado pelo servidor.

Para iniciar um servidor estático manualmente:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Configuração de acesso

A versão recebida possuía usuário e senha fixos no JavaScript. Na importação, esses valores foram removidos e externalizados para `config.js`, que é ignorado pelo Git. O modelo `config.example.js` não contém credenciais.

**Importante:** a autenticação permanece inteiramente no navegador. Credenciais armazenadas em JavaScript/configuração cliente podem ser inspecionadas pelo usuário e não constituem autenticação segura. Não utilize este protótipo para armazenar dados financeiros reais ou disponibilizá-lo em rede como sistema corporativo multiusuário sem implementar autenticação, autorização e persistência no servidor.

## Persistência e limites

Os processos, históricos e anexos são armazenados no `localStorage` do navegador. Não há backend ou banco de dados centralizado nesta baseline. Os dados não são sincronizados entre usuários, navegadores ou dispositivos e podem ser perdidos ao limpar os dados do navegador.

## Estrutura

- `index.html`: interface e estrutura dos formulários, painéis e modais.
- `style.css`: identidade visual e responsividade.
- `script.js`: regras de tela, processos, status, notas fiscais, relatórios e persistência local.
- `config.example.js`: modelo de configuração local.
- `config.js`: arquivo local, não versionado.
- `Processo Financimento.docx`: documento de referência recebido.
- `fundo.jpg`: recurso visual.
- `iniciar-servidor-facchini-multissistemas.bat`: inicializador Windows.

## Arquivos não incluídos

`Relatório Diretoria.webp` foi mantido fora do repositório por ser uma imagem de relatório gerencial potencialmente contendo valores e informações financeiras. O original permanece na pasta PROJETOS DIGITAIS do Google Drive.

## Histórico

Consulte `PROJECT_CONTEXT.md` e `CHANGELOG.md`.
