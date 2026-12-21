# Financing Process Management

[Português (Brasil)](README.pt-BR.md) · [Automated checks](https://github.com/pedrodenadai29/financing-process-management/actions) · [Visual portfolio](https://github.com/pedrodenadai29/pedrodenadai29/blob/main/docs/portfolio-previews.md)

## Overview

Local web prototype for tracking sales-financing processes, including Finame, Leasing and CDC, supporting documents and management reporting.

## How does a financed sale progress?

1. Record the customer, bank, financing type, amount and owner. Filter by bank and financing type to review a leasing portfolio, for example.
2. Open the case and check its movement history and linked invoices before updating its status.
3. Use the portfolio to follow outstanding cases and the invoicing report to check billing. Requested and invoiced amounts can refer to different stages.

**Explore the code** · [index.html](index.html)

## Features

- Process registration, editing, search, filters, sorting and pagination.
- Status lifecycle, movement history and associated invoice records.
- Customer, bank, responsible person, values, dates, PAC and shipping-condition fields.
- Portfolio, invoicing and financed-sales reports; CSV export, printing and light/dark themes.

## Visual demonstration

![Financing process — local demonstration](https://raw.githubusercontent.com/pedrodenadai29/pedrodenadai29/f6f7206f326c75eed7453d5fefc416accbfad204/docs/previews/processo-financiamento.jpg)

Reviewed local session with an empty records table.

## Technology stack

HTML, CSS, vanilla JavaScript, browser localStorage, Lucide and external fonts.

## Installation and usage

Copy `config.example.js` to `config.js` and configure fictional local demonstration credentials. On Windows, use `iniciar-servidor-facchini-multissistemas.bat`; alternatively, with Python 3 installed:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Data, security and limitations

Browser-side authentication is not secure server-side access control. Records and attachments remain in localStorage without multi-user synchronization. Do not use real financial or personal records without server-side authentication, authorization, shared persistence, audit and backup. Keep credentials and operational configuration outside Git.

## Project documentation

[Project context](PROJECT_CONTEXT.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md)

For configuration details and limitations in Portuguese, see [README.pt-BR.md](README.pt-BR.md).
