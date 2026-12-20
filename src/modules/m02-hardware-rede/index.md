---
layout: layouts/module.njk
order: 2
moduleId: m02
title: "M02 — Hardware de Rede: Switch, Roteador e Ponto de Acesso"
subtitle: "Os Equipamentos que Conectam Seus Dispositivos à Rede Local e à Internet"
summary: "Entenda o papel da placa de rede (NIC), switch, roteador, modem/ONT e ponto de acesso Wi-Fi com diagrama acessível e quiz."
description: "Módulo 02 — Hardware de Rede: Switch, Roteador e Ponto de Acesso. Aprenda a função de cada equipamento de rede com linguagem simples e quiz interativo."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Placa de Rede (NIC)"
    href: "#section-1"
  - label: "Hub vs. Switch"
    href: "#section-2"
  - label: "Roteador e Modem/ONT"
    href: "#section-3"
  - label: "Ponto de Acesso (AP)"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Placa de Rede (NIC): A Porta de Entrada do Dispositivo

Para um computador, celular ou console se conectar a uma rede, ele precisa de uma **placa de rede**. Em inglês, ela é chamada de **NIC** (*Network Interface Card*).

Sem a placa de rede, o aparelho não consegue transformar os dados internos em sinais elétricos, luminosos ou ondas de rádio.

### Tipos Mais Comuns de Placa de Rede

- **NIC Ethernet (com fio):** tem a entrada padrão RJ-45 para cabo de rede. É comum em computadores de mesa, notebooks corporativos e servidores.
- **NIC Wi-Fi (sem fio):** usa pequenas antenas internas ou externas para enviar e receber sinais de rádio. Está presente em celulares, tablets e notebooks.
- **NIC de Fibra Óptica:** usada principalmente em servidores e data centers que exigem velocidades muito altas.

### Analogia Prática

Pense na placa de rede como a **porta da sua casa com o número gravado na frente**. Cada placa de rede sai de fábrica com um identificador único chamado **endereço MAC**, que identifica fisicamente aquele equipamento na rede local.

</section>

<section id="section-2">

## 2. Hub Legado vs. Switch: Como Conectar Vários Aparelhos

Quando precisamos ligar vários computadores dentro de uma mesma sala ou escritório, usamos um equipamento concentrador. Antigamente usava-se o **hub**. Hoje, quase todas as redes usam o **switch**.

### O que Fazia o Hub (Equipamento Legado)

O hub é um aparelho simples e antigo. Quando recebe um dado em uma porta, ele **repete esse mesmo dado para todas as outras portas** ao mesmo tempo.

- Todos os computadores recebem a mensagem, mesmo que ela fosse apenas para um deles.
- Dois aparelhos tentando falar ao mesmo tempo causam **colisão de sinais**.
- A rede fica mais lenta e menos segura.

### O que Faz o Switch (Equipamento Atual)

O switch (comutador) é inteligente na rede local. Ele aprende qual aparelho está ligado em cada porta usando os endereços MAC.

- Quando o PC A envia dados para o PC B, o switch entrega **apenas na porta do PC B**.
- Vários pares de computadores podem conversar ao mesmo tempo sem colisão.
- A velocidade da rede é muito melhor aproveitada.

### Analogia Prática

- **Hub:** é como alguém gritando um recado em um salão cheio. Todos escutam e precisam parar de falar para não haver confusão.
- **Switch:** é como uma telefonista que liga diretamente o ramal da pessoa A ao ramal da pessoa B. As outras conversas continuam em paralelo sem interferência.

</section>

<section id="section-3">

## 3. Roteador e Modem/ONT: Saindo para a Internet

O switch conecta aparelhos **dentro da mesma rede local (LAN)**. Mas para sair da sua rede e chegar a sites na Internet, você precisa de dois papéis diferentes: o **roteador** e o **modem** (ou **ONT**).

### O que Faz o Roteador

O **roteador** conecta **redes diferentes** entre si — por exemplo, a rede interna da sua casa à rede do seu provedor de Internet.

- Ele lê os **endereços IP** dos pacotes e decide qual é o melhor caminho até o destino.
- Em casas e pequenos escritórios, também costuma distribuir endereços IP internos automaticamente (via DHCP).
- Ele cria uma fronteira de proteção básica entre a sua rede local e a Internet.

### O que Faz o Modem ou a ONT

O sinal que chega da rua pelo cabo do provedor fala um "idioma físico" diferente do sinal usado nos cabos internos da sua casa.

- **Modem (cabo coaxial ou linha telefônica):** converte o sinal analógico/modulador da operadora em sinal digital Ethernet.
- **ONT (*Optical Network Terminal*):** é o equivalente ao modem para **fibra óptica**. Ela converte os pulsos de luz da fibra em sinal elétrico para a rede local.

### Como Esses Equipamentos se Conectam

<div class="diagram-container">
  <h3>Arquitetura Típica de Equipamentos em uma Rede Local</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m02-title svg-m02-desc">
    <title id="svg-m02-title">Conexão entre Internet, Modem/ONT, Roteador, Switch, Ponto de Acesso e dispositivos</title>
    <desc id="svg-m02-desc">Diagrama horizontal mostrando o caminho da rede: a Internet chega por fibra ou cabo até o Modem/ONT, que se liga ao Roteador. O Roteador se liga ao Switch (para computadores com cabo via placa de rede NIC) e ao Ponto de Acesso Wi-Fi (para celulares e notebooks sem fio).</desc>
    <defs>
      <marker id="arrowhead-m02" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <!-- Internet -->
    <rect x="20" y="95" width="110" height="80" rx="8" fill="#e6f0fa" stroke="#003366" stroke-width="2"/>
    <text x="75" y="130" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="14">Internet</text>
    <text x="75" y="150" text-anchor="middle" fill="#1a1a1a" font-size="11">(Provedor ISP)</text>

    <!-- Seta Internet -> Modem/ONT -->
    <line x1="130" y1="135" x2="180" y2="135" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrowhead-m02)"/>
    <text x="155" y="123" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">Fibra</text>

    <!-- Modem / ONT -->
    <rect x="185" y="95" width="120" height="80" rx="8" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="245" y="128" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Modem / ONT</text>
    <text x="245" y="148" text-anchor="middle" fill="#ffffff" font-size="11">Converte sinal</text>
    <text x="245" y="163" text-anchor="middle" fill="#ffffff" font-size="11">da rua</text>

    <!-- Seta Modem -> Roteador -->
    <line x1="305" y1="135" x2="355" y2="135" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrowhead-m02)"/>
    <text x="330" y="123" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">WAN</text>

    <!-- Roteador -->
    <rect x="360" y="95" width="120" height="80" rx="8" fill="#0066cc" stroke="#1a1a1a" stroke-width="2"/>
    <text x="420" y="128" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Roteador</text>
    <text x="420" y="148" text-anchor="middle" fill="#ffffff" font-size="11">Liga redes</text>
    <text x="420" y="163" text-anchor="middle" fill="#ffffff" font-size="11">(usa IP)</text>

    <!-- Seta Roteador -> Switch -->
    <path d="M 480 120 L 535 70" stroke="#1a1a1a" stroke-width="2.5" fill="none" marker-end="url(#arrowhead-m02)"/>
    <text x="500" y="82" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">LAN</text>

    <!-- Switch -->
    <rect x="540" y="30" width="115" height="70" rx="8" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="597" y="60" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Switch</text>
    <text x="597" y="78" text-anchor="middle" fill="#ffffff" font-size="11">Cabos (MAC)</text>

    <!-- Seta Switch -> PCs -->
    <line x1="655" y1="65" x2="690" y2="65" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrowhead-m02)"/>

    <!-- PCs -->
    <rect x="695" y="30" width="90" height="70" rx="8" fill="#f4f6f8" stroke="#003366" stroke-width="2"/>
    <text x="740" y="58" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">PCs / Cabo</text>
    <text x="740" y="76" text-anchor="middle" fill="#1a1a1a" font-size="11">NIC Ethernet</text>

    <!-- Seta Roteador -> AP -->
    <path d="M 480 150 L 535 195" stroke="#1a1a1a" stroke-width="2.5" fill="none" marker-end="url(#arrowhead-m02)"/>
    <text x="500" y="192" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">LAN</text>

    <!-- Ponto de Acesso -->
    <rect x="540" y="160" width="115" height="70" rx="8" fill="#0066cc" stroke="#1a1a1a" stroke-width="2"/>
    <text x="597" y="190" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Ponto de Acesso</text>
    <text x="597" y="208" text-anchor="middle" fill="#ffffff" font-size="11">Sinal Wi-Fi</text>

    <!-- Seta AP -> Celulares -->
    <line x1="655" y1="195" x2="690" y2="195" stroke="#1a1a1a" stroke-width="2.5" stroke-dasharray="5,3" marker-end="url(#arrowhead-m02)"/>

    <!-- Celulares -->
    <rect x="695" y="160" width="90" height="70" rx="8" fill="#f4f6f8" stroke="#0066cc" stroke-width="2"/>
    <text x="740" y="188" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Celulares</text>
    <text x="740" y="206" text-anchor="middle" fill="#1a1a1a" font-size="11">NIC Wi-Fi</text>

    <!-- Legenda -->
    <text x="20" y="262" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Legenda:</tspan> Linha contínua = conexão com cabo; linha tracejada = conexão sem fio (Wi-Fi).</text>
  </svg>
</div>

</section>

<section id="section-4">

## 4. Ponto de Acesso (AP) e Aparelhos "Tudo-em-Um"

O **Ponto de Acesso** (ou **AP**, do inglês *Access Point*) é o equipamento que cria a rede **Wi-Fi**. Ele recebe a conexão por cabo de rede e a transmite pelo ar usando ondas de rádio.

### Por que o Roteador de Casa Parece Fazer Tudo?

Na maioria das residências, a operadora instala apenas **uma caixa** que junta quatro aparelhos em um só:

1. **Modem ou ONT** (recebe a fibra ou cabo da rua);
2. **Roteador** (conecta sua casa à Internet usando IP);
3. **Switch de 4 portas** (as entradas traseiras para ligar cabos de rede);
4. **Ponto de Acesso Wi-Fi** (as antenas que espalham o sinal sem fio).

### E em Escolas, Hospitais ou Empresas?

Em locais grandes, esses equipamentos costumam ficar **separados**. Um único aparelho residencial não aguenta centenas de pessoas conectadas.

- Um **roteador dedicado** cuida da saída para a Internet.
- Um ou mais **switches com 24 ou 48 portas** interligam salas e computadores.
- Vários **Pontos de Acesso (APs)** são instalados no teto dos corredores para garantir cobertura Wi-Fi sem quedas.

</section>
