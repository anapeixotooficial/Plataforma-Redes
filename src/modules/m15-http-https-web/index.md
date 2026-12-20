---
layout: layouts/module.njk
order: 15
moduleId: m15
title: "M15 — HTTP, HTTPS e Como o Navegador Carrega Sites"
subtitle: "Requisições, respostas, códigos de status e o papel da criptografia TLS"
summary: "Descubra como o navegador conversa com servidores usando HTTP/HTTPS, métodos GET e POST, códigos 200/301/404/500 e TLS."
description: "Módulo 15 — HTTP, HTTPS e Como o Navegador Carrega Sites. Aprenda requisição e resposta HTTP (RFC 9110), métodos, status e segurança HTTPS."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Requisição e Resposta"
    href: "#section-1"
  - label: "Métodos GET e POST"
    href: "#section-2"
  - label: "Códigos de Status"
    href: "#section-3"
  - label: "HTTP vs. HTTPS (TLS)"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Como o Navegador Pede uma Página (Requisição e Resposta)

Toda vez que você clica em um link ou digita um endereço no navegador, ele conversa com um servidor web usando o protocolo **HTTP (Hypertext Transfer Protocol)**, padronizado na RFC 9110.

Essa conversa segue sempre o modelo **cliente–servidor** de **requisição (pedido)** e **resposta**:

1. **Requisição (Request):** O navegador envia um pedido dizendo *o que quer* (ex.: a página `/index.html`).
2. **Processamento:** O servidor encontra o arquivo ou gera a página.
3. **Resposta (Response):** O servidor devolve um código de status e o conteúdo (HTML, imagens, CSS).

**Analogia:** É como fazer um pedido em uma lanchonete. Você pede um prato ao atendente (**requisição**), a cozinha prepara e o atendente traz a bandeja (**resposta**) — ou avisa se o item acabou.

</section>

<section id="section-2">

## 2. Métodos HTTP: GET vs. POST

Cada requisição começa com um **método** (um verbo) que indica a intenção do navegador. Os dois mais comuns no dia a dia são:

### GET — Pedir para Ler

- Usado para **buscar** informações, como carregar uma página, uma imagem ou uma pesquisa.
- Os parâmetros costumam aparecer na própria URL (ex.: `?busca=redes`).
- Não deve alterar dados importantes no servidor.

### POST — Enviar Dados Novos

- Usado para **enviar** informações no corpo da requisição, como um formulário de cadastro, login ou comentário.
- Os dados não ficam expostos diretamente na barra de endereços.
- Cria ou modifica informações no servidor.

Existem outros métodos úteis para sistemas web e APIs, como **PUT** (atualizar) e **DELETE** (apagar).

</section>

<section id="section-3">

## 3. Códigos de Status HTTP

Na primeira linha da resposta, o servidor envia um número de **3 dígitos** chamado **código de status**. Ele resume rapidamente se deu tudo certo ou o que aconteceu:

- **200 OK (Sucesso):** A página foi encontrada e entregue corretamente.
- **301 Moved Permanently (Redirecionamento):** O endereço mudou de forma definitiva; o navegador é levado automaticamente para a nova URL.
- **404 Not Found (Erro do Cliente):** A página ou arquivo pedido não existe naquele endereço.
- **500 Internal Server Error (Erro do Servidor):** Algo falhou dentro do próprio servidor ao tentar montar a resposta.

### Regra Simples das Famílias de Códigos

- **2xx:** Deu certo!
- **3xx:** Mudou de lugar (redirecionamento).
- **4xx:** Erro no pedido feito pelo cliente.
- **5xx:** Erro interno no servidor.

</section>

<section id="section-4">

## 4. HTTP vs. HTTPS: O Cadeado e o TLS

No **HTTP comum** (porta 80), tudo viaja em **texto aberto**. Se alguém interceptar o Wi-Fi público de uma cafeteria, pode ler senhas, formulários e páginas visitadas.

O **HTTPS** (porta 443) é simplesmente o **HTTP protegido por TLS (Transport Layer Security)**. Ele adiciona três proteções essenciais:

- **Criptografia:** Transforma os dados em código embaralhado que só o navegador e o servidor conseguem ler.
- **Autenticidade:** Um **certificado digital** confirma que o site é realmente quem diz ser (e não um site falso).
- **Integridade:** Garante que ninguém alterou a página no meio do caminho.

### Fluxo Visual: Requisição HTTP vs. Túnel Seguro HTTPS

<div class="diagram-container">
  <h3>Como o HTTPS Protege a Conversa entre Navegador e Servidor</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m15-title svg-m15-desc">
    <title id="svg-m15-title">Comparação entre requisição HTTP em texto aberto e HTTPS criptografado com TLS</title>
    <desc id="svg-m15-desc">Diagrama com dois fluxos horizontais entre Navegador à esquerda e Servidor Web à direita. Fluxo superior (HTTP porta 80): seta tracejada mostrando texto aberto "GET /login" com aviso "Visível na rede". Fluxo inferior (HTTPS porta 443): túnel protegido com TLS mostrando dados cifrados "GET /login (TLS)" e resposta "200 OK" com aviso "Protegido contra leitura".</desc>
    <defs>
      <marker id="arrowhead-m15-dark" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
      <marker id="arrowhead-m15-blue" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#003366"/>
      </marker>
    </defs>

    <!-- Navegador -->
    <rect x="20" y="40" width="145" height="175" rx="8" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="92" y="118" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="15">Navegador</text>
    <text x="92" y="138" text-anchor="middle" fill="#ffffff" font-size="11">(Cliente Web)</text>

    <!-- Servidor -->
    <rect x="635" y="40" width="145" height="175" rx="8" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="707" y="118" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="15">Servidor Web</text>
    <text x="707" y="138" text-anchor="middle" fill="#ffffff" font-size="11">Portas 80 / 443</text>

    <!-- Fluxo HTTP (Inseguro) -->
    <rect x="190" y="38" width="420" height="72" rx="6" fill="#fff9e6" stroke="#1a1a1a" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="400" y="58" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">HTTP (Porta 80) — Texto Aberto (Sem Criptografia)</text>
    <line x1="175" y1="82" x2="623" y2="82" stroke="#1a1a1a" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arrowhead-m15-dark)"/>
    <text x="400" y="100" text-anchor="middle" fill="#1a1a1a" font-size="11">GET /login | Senha visível se interceptada na rede</text>

    <!-- Fluxo HTTPS (Seguro) -->
    <rect x="190" y="132" width="420" height="86" rx="6" fill="#eef4fa" stroke="#003366" stroke-width="2.5"/>
    <rect x="295" y="122" width="210" height="22" rx="4" fill="#0066cc"/>
    <text x="400" y="137" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">TÚNEL CRIPTOGRAFADO TLS</text>
    <line x1="175" y1="166" x2="623" y2="166" stroke="#003366" stroke-width="3" marker-end="url(#arrowhead-m15-blue)"/>
    <text x="400" y="160" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">HTTPS (443): Requisição cifrada (GET / POST)</text>
    <line x1="625" y1="196" x2="177" y2="196" stroke="#003366" stroke-width="3" marker-end="url(#arrowhead-m15-blue)"/>
    <text x="400" y="190" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">Resposta cifrada: 200 OK + HTML/Imagens</text>

    <!-- Legenda -->
    <text x="400" y="255" text-anchor="middle" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Dica:</tspan> Prefira sempre sites com <tspan font-weight="bold">https://</tspan>, especialmente ao digitar senhas ou dados pessoais.</text>
  </svg>
</div>

Hoje, os navegadores modernos exibem avisos de *"Não seguro"* sempre que um site ainda usa apenas HTTP sem criptografia.

</section>
