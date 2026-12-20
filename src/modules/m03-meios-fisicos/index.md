---
layout: layouts/module.njk
order: 3
moduleId: m03
title: "M03 — Meios Físicos: Cobre, Fibra Óptica e Rádio"
subtitle: "Por Onde os Sinais Viajam: Cabos, Luz e Ondas Sem Fio"
summary: "Conheça os meios físicos de transmissão — cabo par trançado UTP/STP, fibra óptica monomodo e multimodo, ondas de rádio, atenuação e interferência."
description: "Módulo 03 — Meios Físicos: Cobre, Fibra Óptica e Rádio. Entenda como sinais viajam por cabos de cobre, fibra óptica e rádio com diagrama acessível e quiz."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Cabo Par Trançado"
    href: "#section-1"
  - label: "Fibra Óptica"
    href: "#section-2"
  - label: "Ondas de Rádio"
    href: "#section-3"
  - label: "Atenuação e Interferência"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Cabo Par Trançado (Cobre): UTP e STP

Os cabos de rede mais comuns em casas, escolas e escritórios são feitos de **cobre** e chamados de **cabos de par trançado**. Por dentro, eles têm 8 fios finos organizados em 4 pares enrolados entre si.

### Por que os Fios São Trançados?

Quando a eletricidade passa por um fio, ela cria um pequeno campo eletromagnético que pode atrapalhar o fio vizinho. **Trançar os pares** cancela grande parte dessa interferência de forma natural.

### UTP vs. STP

- **UTP (*Unshielded Twisted Pair* — Sem Blindagem):** é o cabo azul ou cinza mais usado no dia a dia. É barato, flexível e fácil de instalar, mas sofre mais interferência se passar perto de cabos de alta tensão.
- **STP (*Shielded Twisted Pair* — Com Blindagem):** possui uma camada metálica extra ao redor dos fios. É usado em fábricas ou locais com muito ruído elétrico.

### Categorias e Distância Máxima

Os cabos são classificados por categorias, como **Cat5e** (até 1 Gbps) e **Cat6 / Cat6a** (até 10 Gbps em trechos curtos). Em redes Ethernet padrão, o limite prático de um trecho de cabo par trançado é de **100 metros**.

### Analogia Prática

Pense no cabo UTP como uma **estrada comum** bem asfaltada para uso urbano. Já o cabo STP é como uma **estrada com barreiras acústicas**, protegida contra o barulho externo.

</section>

<section id="section-2">

## 2. Fibra Óptica: Dados na Velocidade da Luz

Diferente do cobre, que usa pulsos elétricos, a **fibra óptica** transmite dados usando **pulsos de luz** dentro de um filamento muito fino de vidro ou plástico especial.

### Principais Vantagens da Fibra

- **Velocidade muito alta:** transporta grandes volumes de dados ao mesmo tempo.
- **Longas distâncias:** o sinal percorre quilômetros sem precisar ser reforçado com frequência.
- **Imunidade a interferência eletromagnética:** como usa luz em vez de eletricidade, motores, raios ou cabos de energia não causam ruído no sinal.

### Monomodo vs. Multimodo

- **Fibra Monomodo (SMF):** tem núcleo muito fino (cerca de 9 micrômetros) e usa laser. Um único feixe de luz viaja em linha reta, alcançando **dezenas de quilômetros**. É usada por operadoras e interligações entre cidades.
- **Fibra Multimodo (MMF):** tem núcleo mais largo (50 ou 62,5 micrômetros) e usa LED ou laser simples. Vários feixes refletem nas paredes internas; alcança **centenas de metros** e custa menos nos equipamentos. É comum dentro de prédios e data centers.

### Comparação Visual dos Meios Físicos

<div class="diagram-container">
  <h3>Comparação: Cobre (Par Trançado), Fibra Óptica e Rádio</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m03-title svg-m03-desc">
    <title id="svg-m03-title">Comparação entre os três meios físicos de transmissão de rede</title>
    <desc id="svg-m03-desc">Diagrama em três colunas comparando Cabo Par Trançado de cobre (sinal elétrico, alcance até 100 metros, sensível a interferência elétrica), Fibra Óptica (sinal de luz, alcance de centenas de metros a dezenas de quilômetros, imune a interferência elétrica) e Ondas de Rádio (sinal sem fio pelo ar, alcance variável com obstáculos, sujeito a interferência de paredes e outros aparelhos).</desc>

    <!-- Coluna 1: Cobre -->
    <rect x="20" y="25" width="235" height="210" rx="8" fill="#f4f6f8" stroke="#003366" stroke-width="2"/>
    <rect x="20" y="25" width="235" height="44" rx="8" fill="#003366"/>
    <text x="137" y="52" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">1. Cobre (UTP / STP)</text>
    <!-- Representação simples de onda elétrica -->
    <path d="M 45 98 L 65 82 L 85 114 L 105 82 L 125 114 L 145 82 L 165 114 L 185 98" stroke="#0066cc" stroke-width="3" fill="none"/>
    <text x="215" y="102" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">Elétrico</text>
    <text x="35" y="142" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Sinal:</tspan> Pulsos elétricos</text>
    <text x="35" y="166" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Alcance:</tspan> Até 100 m (LAN)</text>
    <text x="35" y="190" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Interferência:</tspan> Média (UTP)</text>
    <text x="35" y="214" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Uso:</tspan> Casas e escritórios</text>

    <!-- Coluna 2: Fibra Óptica -->
    <rect x="282" y="25" width="235" height="210" rx="8" fill="#f4f6f8" stroke="#0066cc" stroke-width="2"/>
    <rect x="282" y="25" width="235" height="44" rx="8" fill="#0066cc"/>
    <text x="399" y="52" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">2. Fibra Óptica</text>
    <!-- Representação simples de feixe de luz -->
    <line x1="305" y1="98" x2="435" y2="98" stroke="#003366" stroke-width="4"/>
    <circle cx="445" cy="98" r="6" fill="#003366"/>
    <text x="480" y="102" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">Luz</text>
    <text x="297" y="142" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Sinal:</tspan> Pulsos de luz</text>
    <text x="297" y="166" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Alcance:</tspan> Metros a dezenas km</text>
    <text x="297" y="190" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Interferência:</tspan> Imune a EMI</text>
    <text x="297" y="214" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Uso:</tspan> Operadoras e prédios</text>

    <!-- Coluna 3: Rádio -->
    <rect x="545" y="25" width="235" height="210" rx="8" fill="#f4f6f8" stroke="#003366" stroke-width="2"/>
    <rect x="545" y="25" width="235" height="44" rx="8" fill="#003366"/>
    <text x="662" y="52" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">3. Ondas de Rádio</text>
    <!-- Representação simples de ondas sem fio -->
    <path d="M 575 98 Q 595 74 615 98 T 655 98 T 695 98" stroke="#0066cc" stroke-width="3" fill="none" stroke-dasharray="6,3"/>
    <text x="738" y="102" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">Sem fio</text>
    <text x="560" y="142" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Sinal:</tspan> Ondas eletromagnéticas</text>
    <text x="560" y="166" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Alcance:</tspan> Varia com paredes</text>
    <text x="560" y="190" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Interferência:</tspan> Alta no ar</text>
    <text x="560" y="214" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Uso:</tspan> Wi-Fi, 4G/5G, satélite</text>

    <!-- Legenda -->
    <text x="20" y="262" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Legenda:</tspan> EMI = Interferência Eletromagnética. Todos os meios têm rótulos explícitos de sinal, alcance e uso.</text>
  </svg>
</div>

</section>

<section id="section-3">

## 3. Ondas de Rádio: Comunicação Sem Fio

Os meios **não guiados** não usam cabos. Eles enviam informações pelo ar por meio de **ondas eletromagnéticas de rádio**.

### Onde Usamos Ondas de Rádio em Redes?

- **Wi-Fi:** conecta celulares e notebooks dentro de casa ou do trabalho.
- **Redes móveis (4G e 5G):** conectam aparelhos em movimento usando torres de telefonia.
- **Links de rádio e satélite:** levam Internet a áreas rurais ou locais onde passar cabos é difícil.

### Vantagens e Limites

A grande vantagem do rádio é a **mobilidade**: você pode andar pela sala sem ficar preso a um fio.

Por outro lado, o ar é um meio **compartilhado**. Paredes grossas, espelhos, água e outros aparelhos sem fio reduzem a qualidade da conexão.

</section>

<section id="section-4">

## 4. Atenuação e Interferência: Os Inimigos do Sinal

Todo sinal que viaja por um meio físico sofre perdas e ruídos. Entender dois conceitos básicos ajuda a resolver muitos problemas de rede.

### O que é Atenuação?

**Atenuação** é a perda gradual da força do sinal conforme ele percorre uma distância maior.

- **Analogia:** imagine gritar para um amigo. A 5 metros ele ouve perfeitamente. A 150 metros sua voz chega fraca demais para ser entendida.
- **Na prática:** por isso um cabo de cobre Ethernet não deve passar de 100 metros, e o Wi-Fi fica fraco no quarto mais distante do roteador.

### O que é Interferência?

**Interferência** ocorre quando sinais indesejados se misturam ao sinal original e corrompem os dados.

- **EMI (Interferência Eletromagnética):** causada por motores, micro-ondas, lâmpadas fluorescentes ou cabos elétricos colados em cabos de rede UTP.
- **Diafonia (*Crosstalk*):** quando o sinal de um fio dentro do cabo vaza para o fio vizinho (o trançamento do cabo ajuda a reduzir isso).
- **Interferência de Rádio:** ocorre quando muitos roteadores Wi-Fi vizinhos usam o mesmo canal ao mesmo tempo.

### Como Reduzir Esses Problemas?

1. Respeite o limite de 100 metros em cabos de par trançado.
2. Evite passar cabos UTP junto com cabos de energia elétrica na mesma tubulação.
3. Prefira fibra óptica para interligar prédios ou locais com forte ruído elétrico.
4. Posicione o roteador Wi-Fi em local central, alto e longe de obstáculos metálicos.

</section>
