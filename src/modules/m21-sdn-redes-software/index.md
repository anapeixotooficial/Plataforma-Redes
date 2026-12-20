---
layout: layouts/module.njk
order: 21
moduleId: m21
title: "M21 — Redes Definidas por Software (SDN)"
subtitle: "Separando o Cérebro dos Switches Para Automatizar e Escalar Redes"
summary: "Entenda a separação entre plano de controle e plano de dados, o controlador SDN centralizado, o OpenFlow e os ganhos de automação."
description: "Módulo 21 — Redes Definidas por Software (SDN). Aprenda como o controlador centralizado, o OpenFlow e a programabilidade transformam redes modernas."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Controle vs Dados"
    href: "#section-1"
  - label: "Arquitetura SDN"
    href: "#section-2"
  - label: "Como o OpenFlow Atua"
    href: "#section-3"
  - label: "Automação e Failover"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
---

<section id="section-1">

## 1. Plano de Controle vs Plano de Dados

Em uma **rede tradicional**, cada roteador e cada switch funciona como uma caixinha fechada que faz **duas tarefas ao mesmo tempo**:

- **Plano de Controle (o "Cérebro"):** decide qual é o melhor caminho, troca tabelas de rotas e calcula regras de segurança.
- **Plano de Dados (os "Músculos"):** encaminha os pacotes de uma porta física para outra em altíssima velocidade.

### O Problema das Redes Tradicionais

Se uma empresa tem 100 switches e precisa criar uma nova VLAN ou bloquear um ataque, o administrador precisava entrar em dezenas de equipamentos, um por um, correndo risco de erro humano.

### A Ideia Central do SDN

A **SDN (Software-Defined Networking — Rede Definida por Software)** **separa** o cérebro dos músculos:

- O **Plano de Controle** sai de dentro de cada switch e vai para um software centralizado chamado **Controlador SDN**.
- Os switches e roteadores ficam focados no **Plano de Dados**: apenas encaminham pacotes seguindo as regras que o controlador enviou.

**Analogia:** em vez de cada cruzamento da cidade ter um guarda de trânsito tomando decisões isoladas sem ver o resto do mapa, uma central inteligente enxerga toda a cidade ao vivo e coordena todos os semáforos juntos.

</section>

<section id="section-2">

## 2. As Três Camadas da Arquitetura SDN

Uma arquitetura SDN clássica organiza a rede em três camadas claras, conectadas por interfaces abertas (APIs):

1. **Plano de Aplicações (Topo):** programas de segurança, balanceamento de carga, monitoramento e automação criados pela equipe de rede. Eles conversam com o controlador usando **APIs Northbound** (geralmente REST).
2. **Plano de Controle (Meio — Controlador SDN):** o "sistema operacional da rede". Ele enxerga toda a topologia de switches, calcula os melhores caminhos e traduz intenções de alto nível em regras simples.
3. **Plano de Dados / Infraestrutura (Base):** switches físicos ou virtuais que apenas executam as regras recebidas do controlador por meio de **APIs Southbound** (como **OpenFlow**, NETCONF ou P4Runtime).

<div class="diagram-container">
  <h3>Arquitetura SDN: Separação entre Plano de Controle e Plano de Dados</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m21-title svg-m21-desc">
    <title id="svg-m21-title">Arquitetura em três camadas de uma Rede Definida por Software (SDN) com controlador centralizado e OpenFlow</title>
    <desc id="svg-m21-desc">Diagrama vertical em três camadas. No topo, Plano de Aplicações com Firewall, Balanceador e Monitoramento conectados por API Northbound REST ao centro. No meio, Controlador SDN Centralizado (Plano de Controle) com visão global da rede. Abaixo, setas rotuladas API Southbound OpenFlow enviam tabelas de fluxo para três switches no Plano de Dados (Switch 1, Switch 2 e Switch 3), que encaminham pacotes entre si.</desc>
    <defs>
      <marker id="arrow-m21" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <!-- Camada 1: Aplicações -->
    <rect x="40" y="14" width="720" height="52" fill="#e6f2ff" stroke="#0066cc" stroke-width="2" rx="6"/>
    <text x="55" y="34" fill="#1a1a1a" font-weight="bold" font-size="12">PLANO DE APLICAÇÕES</text>
    <rect x="235" y="22" width="145" height="34" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="307" y="43" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">Políticas de Firewall</text>
    <rect x="400" y="22" width="160" height="34" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="480" y="43" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">Balanceamento de Carga</text>
    <rect x="580" y="22" width="160" height="34" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="660" y="43" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">Monitoramento / QoS</text>

    <!-- Northbound -->
    <line x1="400" y1="66" x2="400" y2="96" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m21)"/>
    <text x="415" y="85" fill="#1a1a1a" font-weight="bold" font-size="11">API Northbound (REST / Políticas)</text>

    <!-- Camada 2: Controlador SDN -->
    <rect x="140" y="98" width="520" height="56" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="400" y="122" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">CONTROLADOR SDN CENTRALIZADO (Plano de Controle)</text>
    <text x="400" y="142" text-anchor="middle" fill="#ffffff" font-size="11">Visão global da rede • Calcula rotas • Envia tabelas de fluxo</text>

    <!-- Southbound -->
    <line x1="250" y1="154" x2="170" y2="192" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m21)"/>
    <line x1="400" y1="154" x2="400" y2="192" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m21)"/>
    <line x1="550" y1="154" x2="630" y2="192" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m21)"/>
    <rect x="295" y="160" width="210" height="22" fill="#ffcc00" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="400" y="175" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">API Southbound (OpenFlow)</text>

    <!-- Camada 3: Plano de Dados -->
    <rect x="40" y="194" width="720" height="58" fill="#f5f5f5" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="55" y="212" fill="#1a1a1a" font-weight="bold" font-size="11">PLANO DE DADOS</text>

    <rect x="115" y="208" width="130" height="36" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="180" y="230" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">Switch 1 (Fluxos)</text>

    <rect x="335" y="208" width="130" height="36" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="400" y="230" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">Switch 2 (Fluxos)</text>

    <rect x="555" y="208" width="130" height="36" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="620" y="230" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">Switch 3 (Fluxos)</text>

    <line x1="245" y1="226" x2="335" y2="226" stroke="#1a1a1a" stroke-width="2"/>
    <line x1="465" y1="226" x2="555" y2="226" stroke="#1a1a1a" stroke-width="2"/>

    <text x="40" y="270" font-size="12" fill="#1a1a1a"><tspan font-weight="bold">Resumo:</tspan> O controlador decide as regras centralmente; os switches apenas encaminham pacotes em alta velocidade.</text>
  </svg>
</div>

</section>

<section id="section-3">

## 3. Como o OpenFlow Funciona (Match-Action)

O protocolo **OpenFlow** foi o marco histórico que popularizou o SDN. Ele padroniza como o controlador envia regras para os switches na forma de **tabelas de fluxo (Flow Tables)**.

Cada regra em uma tabela de fluxo funciona no modelo **Combinar e Agir (*Match-Action*)**:

1. **Match (Critério):** verifica campos do pacote — por exemplo, IP de origem, porta TCP de destino (como porta 443), VLAN ID ou endereço MAC.
2. **Action (Ação):** define o que o switch deve fazer se o pacote bater com o critério:
   - Encaminhar pela porta 3;
   - Descartar (bloquear ataque);
   - Alterar marcação de QoS (DSCP);
   - Enviar uma cópia ao controlador caso seja um tráfego desconhecido (*Packet-In*).
3. **Counters (Contadores):** o switch conta quantos pacotes e bytes passaram por aquela regra, gerando estatísticas em tempo real.

Com esse modelo simples, um único equipamento SDN pode agir como switch, roteador, firewall ou balanceador de carga apenas mudando as regras enviadas pelo software.

</section>

<section id="section-4">

## 4. Benefícios Reais: Automação e Failover Rápido

O conceito de SDN hoje está no coração de grandes nuvens (AWS, Google Cloud, Azure), data centers modernos e redes **SD-WAN** que ligam filiais de empresas.

### 1. Automação e Menos Erro Humano

Em vez de digitar comandos manuais em 50 roteadores, o administrador define uma política uma única vez no controlador (ou em código de automação). O controlador distribui a regra padronizada para toda a rede em segundos.

### 2. Failover Rápido e Inteligente

Como o controlador SDN tem **visão global** da rede em tempo real:

- Se um link de fibra entre a matriz e uma filial cair ou apresentar perda alta de pacotes, o controlador percebe imediatamente.
- Em frações de segundo, ele atualiza as tabelas de fluxo e desvia o tráfego crítico (como voz e sistemas de caixa) para o link reserva.

### 3. Cuidado Essencial: Redundância do Controlador

Como o controlador é o cérebro da rede, ele **nunca deve ficar em um único servidor isolado**. Em ambientes reais, usa-se um **cluster de controladores** (vários servidores sincronizados) para evitar um ponto único de falha.

</section>
