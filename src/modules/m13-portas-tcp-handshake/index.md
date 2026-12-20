---
layout: layouts/module.njk
order: 13
moduleId: m13
title: "M13 — Portas, Sockets, TCP e Handshake"
subtitle: "Como programas se encontram na rede e garantem entrega confiável"
summary: "Aprenda o que são portas e sockets, como funciona o Three-Way Handshake do TCP e por que ele garante entrega sem perdas."
description: "Módulo 13 — Portas, Sockets, TCP e Handshake. Entenda portas bem conhecidas, sockets, SYN/SYN-ACK/ACK, controle de fluxo e retransmissão."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Portas Bem Conhecidas"
    href: "#section-1"
  - label: "O que são Sockets?"
    href: "#section-2"
  - label: "Three-Way Handshake"
    href: "#section-3"
  - label: "Fluxo e Retransmissão"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Portas: O Número do Apartamento na Rede

O endereço IP leva o pacote até o **computador certo**. Porém, esse computador pode estar rodando um navegador, um aplicativo de música e um jogo ao mesmo tempo. Como ele sabe para qual programa entregar cada dado?

A resposta está nas **portas lógicas**. Cada porta é um número de `0` a `65535` usado pela camada de transporte.

**Analogia:** O endereço IP é o **endereço do prédio**. A porta é o **número do apartamento** onde mora cada serviço.

### Portas Bem Conhecidas (0 a 1023)

Alguns serviços usam portas padronizadas pela IANA para que qualquer dispositivo saiba onde encontrá-los:

- **Porta 80 (HTTP):** Sites sem criptografia.
- **Porta 443 (HTTPS):** Sites seguros com criptografia TLS.
- **Porta 22 (SSH):** Acesso remoto seguro por linha de comando.
- **Porta 53 (DNS):** Tradução de nomes de domínio em endereços IP.

Já o seu computador, quando inicia uma conexão como cliente, escolhe automaticamente uma **porta temporária (efêmera)** alta, como `51420`, para receber a resposta de volta.

</section>

<section id="section-2">

## 2. O que é um Socket?

Um **socket** é a combinação exata de **endereço IP + número da porta**. Ele funciona como uma "tomada" virtual onde um aplicativo se conecta à rede.

Por exemplo, quando seu navegador abre um site seguro, a conversa acontece entre dois sockets:

- **Socket do cliente:** `192.168.1.10:51420` (seu IP + porta temporária da aba do navegador)
- **Socket do servidor:** `93.184.216.34:443` (IP do site + porta HTTPS)

Graças aos sockets, você pode abrir dez abas diferentes no mesmo site ao mesmo tempo. Cada aba recebe uma porta de origem diferente, e o sistema operacional nunca mistura as respostas.

</section>

<section id="section-3">

## 3. TCP e o Three-Way Handshake

O **TCP (Transmission Control Protocol)**, especificado na RFC 9293, é o protocolo usado quando nenhum dado pode se perder — como ao baixar um arquivo, abrir um site ou enviar um e-mail.

Antes de enviar qualquer arquivo, o TCP faz uma apresentação formal chamada **Three-Way Handshake** (aperto de mão em três etapas).

**Analogia:** É como atender um telefonema:
1. *"Alô, você está me ouvindo?"* (**SYN**)
2. *"Sim, estou! E você está me ouvindo?"* (**SYN-ACK**)
3. *"Estou sim! Pode começar."* (**ACK**)

### Diagrama do Three-Way Handshake (TCP)

<div class="diagram-container">
  <h3>Estabelecimento de Conexão TCP em Três Etapas</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m13-title svg-m13-desc">
    <title id="svg-m13-title">Fluxo do Three-Way Handshake no protocolo TCP</title>
    <desc id="svg-m13-desc">Diagrama de sequência com Cliente à esquerda e Servidor à direita. Etapa 1: seta da esquerda para a direita rotulada 1. SYN (Pedido de conexão). Etapa 2: seta da direita para a esquerda rotulada 2. SYN-ACK (Confirmação e aceite). Etapa 3: seta da esquerda para a direita rotulada 3. ACK (Conexão estabelecida).</desc>
    <defs>
      <marker id="arrowhead-m13-right" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#003366"/>
      </marker>
      <marker id="arrowhead-m13-left" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#0066cc"/>
      </marker>
    </defs>

    <!-- Cliente -->
    <rect x="60" y="20" width="160" height="48" rx="6" fill="#003366" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="140" y="42" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Cliente</text>
    <text x="140" y="59" text-anchor="middle" fill="#ffffff" font-size="11">Porta efêmera: 51420</text>
    <line x1="140" y1="68" x2="140" y2="235" stroke="#003366" stroke-width="3"/>

    <!-- Servidor -->
    <rect x="580" y="20" width="160" height="48" rx="6" fill="#003366" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="660" y="42" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Servidor</text>
    <text x="660" y="59" text-anchor="middle" fill="#ffffff" font-size="11">Porta HTTPS: 443</text>
    <line x1="660" y1="68" x2="660" y2="235" stroke="#003366" stroke-width="3"/>

    <!-- Passo 1: SYN -->
    <line x1="148" y1="95" x2="648" y2="115" stroke="#003366" stroke-width="3" marker-end="url(#arrowhead-m13-right)"/>
    <rect x="275" y="78" width="250" height="24" rx="4" fill="#eef4fa" stroke="#003366" stroke-width="1"/>
    <text x="400" y="94" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">1. SYN — Quero conectar (Seq=100)</text>

    <!-- Passo 2: SYN-ACK -->
    <line x1="652" y1="145" x2="152" y2="165" stroke="#0066cc" stroke-width="3" stroke-dasharray="7 4" marker-end="url(#arrowhead-m13-left)"/>
    <rect x="255" y="130" width="290" height="24" rx="4" fill="#ffcc00" stroke="#1a1a1a" stroke-width="1"/>
    <text x="400" y="146" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">2. SYN-ACK — Aceito (Seq=300, Ack=101)</text>

    <!-- Passo 3: ACK -->
    <line x1="148" y1="195" x2="648" y2="215" stroke="#003366" stroke-width="3" marker-end="url(#arrowhead-m13-right)"/>
    <rect x="265" y="180" width="270" height="24" rx="4" fill="#eef4fa" stroke="#003366" stroke-width="1"/>
    <text x="400" y="196" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">3. ACK — Conectado! (Ack=301)</text>

    <!-- Rodapé -->
    <text x="400" y="260" text-anchor="middle" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Resultado:</tspan> Só após o 3º passo (ACK) os dados da página começam a ser enviados com segurança.</text>
  </svg>
</div>

</section>

<section id="section-4">

## 4. Controle de Fluxo, Ordem e Retransmissão

Depois que o aperto de mão termina, o TCP cuida de três garantias importantes durante toda a conversa:

### 1. Numeração e Reordenação

Cada segmento TCP recebe um **número de sequência**. Se os pacotes chegarem fora de ordem (por exemplo, parte 3 antes da parte 2), o destino coloca tudo na ordem exata antes de entregar ao aplicativo.

### 2. Confirmação (ACK) e Retransmissão

Quando o receptor recebe os dados, envia um aviso de confirmação (**ACK**). Se o remetente esperar demais sem receber esse aviso (timeout), ele conclui que o pacote se perdeu no caminho e faz a **retransmissão** automática.

### 3. Controle de Fluxo (Janela Deslizante)

Um servidor rápido pode enviar dados depressa demais para um celular com memória cheia. Para evitar engasgos, o receptor informa no cabeçalho TCP o tamanho da sua **janela de recepção**, dizendo quantos bytes consegue receber naquele momento.

**Analogia:** É como ditar um texto para alguém anotar no caderno. Se a pessoa pedir *"vai mais devagar"*, você reduz o ritmo para ela não perder nenhuma palavra.

</section>
