---
layout: layouts/module.njk
order: 6
moduleId: m06
title: "M06 — Redes Sem Fio: Wi-Fi e Segurança Básica"
subtitle: "Padrão IEEE 802.11, Bandas de Frequência, Canais e Proteção com WPA2/WPA3"
summary: "Entenda como o Wi-Fi (IEEE 802.11) funciona, compare as bandas de 2,4 GHz, 5 GHz e 6 GHz, conheça canais, interferência e boas práticas de segurança com WPA2 e WPA3."
description: "Módulo 06 — Redes Sem Fio: Wi-Fi e Segurança Básica. Aprenda sobre IEEE 802.11, bandas 2,4/5/6 GHz, canais, WPA2 vs. WPA3 e boas práticas com quiz acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "O que é Wi-Fi (802.11)?"
    href: "#section-1"
  - label: "Bandas 2,4 / 5 / 6 GHz"
    href: "#section-2"
  - label: "Canais e Interferência"
    href: "#section-3"
  - label: "WPA2, WPA3 e Boas Práticas"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. O que é o Wi-Fi (Família IEEE 802.11)?

**Wi-Fi** é o nome comercial das redes locais sem fio (**WLAN**) baseadas na família de padrões **IEEE 802.11**.

Em vez de enviar dados por cabos Ethernet, o Ponto de Acesso (roteador Wi-Fi) transmite quadros pelo ar usando ondas de rádio.

### Principais Gerações do Wi-Fi

Para facilitar a vida do consumidor, a Wi-Fi Alliance passou a usar números simples além das siglas técnicas:

- **Wi-Fi 4 (802.11n):** popularizou o uso de múltiplas antenas (MIMO) em 2,4 GHz e 5 GHz.
- **Wi-Fi 5 (802.11ac):** trouxe velocidades bem maiores operando na banda de 5 GHz.
- **Wi-Fi 6 / 6E (802.11ax):** melhora o desempenho em locais cheios de aparelhos; o **6E** adicionou a nova banda de **6 GHz**.
- **Wi-Fi 7 (802.11be):** geração mais recente, focada em altíssima velocidade e latência muito baixa.

### SSID: O Nome da Rede

O **SSID** (*Service Set Identifier*) é o nome visível que aparece na lista de redes do seu celular (por exemplo, `Escola_Lab01`).

</section>

<section id="section-2">

## 2. Bandas de Frequência: 2,4 GHz vs. 5 GHz vs. 6 GHz

O Wi-Fi usa diferentes faixas de radiofrequência (bandas). Existe sempre uma troca entre **alcance** (atravessar paredes) e **velocidade**.

### Comparação Prática das Três Bandas

- **2,4 GHz — Maior alcance, menor velocidade:**
  - Atravessa paredes e móveis com mais facilidade.
  - É muito congestionada (usada também por Bluetooth, babás eletrônicas e fornos micro-ondas).
- **5 GHz — Equilíbrio entre velocidade e alcance:**
  - Bem mais rápida e com mais canais livres que 2,4 GHz.
  - Perde força mais rápido ao atravessar paredes grossas.
- **6 GHz (Wi-Fi 6E e Wi-Fi 7) — Máxima velocidade, menor alcance:**
  - Faixa nova, muito larga e quase sem interferência de aparelhos antigos.
  - Ideal para uso no mesmo cômodo ou perto do roteador.

### Analogia Prática

Pense nas bandas como **estradas**:

- **2,4 GHz:** uma estrada longa que chega longe no interior, mas tem poucas faixas e vive engarrafada.
- **5 GHz:** uma rodovia moderna com várias pistas rápidas.
- **6 GHz:** uma avenida expressa novinha, superlarga e quase vazia, mas que cobre uma distância mais curta.

### Comparação Visual das Bandas Wi-Fi

<div class="diagram-container">
  <h3>Alcance vs. Velocidade nas Bandas 2,4 GHz, 5 GHz e 6 GHz</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m06-title svg-m06-desc">
    <title id="svg-m06-title">Comparação de alcance, velocidade e congestionamento entre as bandas Wi-Fi de 2,4 GHz, 5 GHz e 6 GHz</title>
    <desc id="svg-m06-desc">Diagrama de barras horizontais comparando as três bandas de Wi-Fi. Em 2,4 GHz: alcance Alto, velocidade Menor e congestionamento Alto. Em 5 GHz: alcance Médio, velocidade Alta e congestionamento Médio. Em 6 GHz: alcance Curto, velocidade Muito Alta e congestionamento Muito Baixo.</desc>

    <!-- Cabeçalho -->
    <text x="400" y="26" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="14">Comparação das Bandas de Frequência Wi-Fi</text>

    <!-- Linha 1: 2.4 GHz -->
    <rect x="20" y="45" width="760" height="62" rx="8" fill="#f4f6f8" stroke="#003366" stroke-width="2"/>
    <rect x="20" y="45" width="120" height="62" rx="8" fill="#003366"/>
    <text x="80" y="72" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="15">2,4 GHz</text>
    <text x="80" y="92" text-anchor="middle" fill="#ffffff" font-size="11">Mais alcance</text>

    <text x="160" y="68" fill="#1a1a1a" font-size="12" font-weight="bold">Alcance:</text>
    <rect x="235" y="55" width="210" height="16" rx="3" fill="#003366"/>
    <text x="455" y="68" fill="#1a1a1a" font-size="12" font-weight="bold">Alto (atravessa paredes)</text>

    <text x="160" y="94" fill="#1a1a1a" font-size="12" font-weight="bold">Velocidade:</text>
    <rect x="235" y="81" width="75" height="16" rx="3" fill="#0066cc"/>
    <text x="320" y="94" fill="#1a1a1a" font-size="12">Menor | Congestionamento: Alto</text>

    <!-- Linha 2: 5 GHz -->
    <rect x="20" y="118" width="760" height="62" rx="8" fill="#f4f6f8" stroke="#0066cc" stroke-width="2"/>
    <rect x="20" y="118" width="120" height="62" rx="8" fill="#0066cc"/>
    <text x="80" y="145" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="15">5 GHz</text>
    <text x="80" y="165" text-anchor="middle" fill="#ffffff" font-size="11">Equilíbrio</text>

    <text x="160" y="141" fill="#1a1a1a" font-size="12" font-weight="bold">Alcance:</text>
    <rect x="235" y="128" width="140" height="16" rx="3" fill="#003366"/>
    <text x="385" y="141" fill="#1a1a1a" font-size="12" font-weight="bold">Médio</text>

    <text x="160" y="167" fill="#1a1a1a" font-size="12" font-weight="bold">Velocidade:</text>
    <rect x="235" y="154" width="155" height="16" rx="3" fill="#0066cc"/>
    <text x="400" y="167" fill="#1a1a1a" font-size="12">Alta | Congestionamento: Médio</text>

    <!-- Linha 3: 6 GHz -->
    <rect x="20" y="191" width="760" height="62" rx="8" fill="#f4f6f8" stroke="#003366" stroke-width="2"/>
    <rect x="20" y="191" width="120" height="62" rx="8" fill="#003366"/>
    <text x="80" y="218" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="15">6 GHz</text>
    <text x="80" y="238" text-anchor="middle" fill="#ffffff" font-size="11">Wi-Fi 6E / 7</text>

    <text x="160" y="214" fill="#1a1a1a" font-size="12" font-weight="bold">Alcance:</text>
    <rect x="235" y="201" width="80" height="16" rx="3" fill="#003366"/>
    <text x="325" y="214" fill="#1a1a1a" font-size="12" font-weight="bold">Curto (mesmo ambiente)</text>

    <text x="160" y="240" fill="#1a1a1a" font-size="12" font-weight="bold">Velocidade:</text>
    <rect x="235" y="227" width="215" height="16" rx="3" fill="#0066cc"/>
    <text x="460" y="240" fill="#1a1a1a" font-size="12">Muito Alta | Congestionamento: Baixo</text>

    <!-- Legenda -->
    <text x="20" y="272" fill="#1a1a1a" font-size="11"><tspan font-weight="bold">Legenda:</tspan> Barra azul-marinho = Alcance; barra azul-médio = Velocidade. Todos os níveis possuem rótulos textuais explícitos.</text>
  </svg>
</div>

</section>

<section id="section-3">

## 3. Canais e Interferência no Wi-Fi

Cada banda de Wi-Fi é dividida em pequenos "corredores" chamados **canais**.

### O Problema da Sobreposição em 2,4 GHz

Na banda de **2,4 GHz**, os canais são muito próximos uns dos outros. Em quase todos os países, existem apenas **3 canais que não se sobrepõem**: **1, 6 e 11**.

Se o seu roteador usa o canal 3 e o do vizinho usa o canal 1, os dois sinais se chocam e causam **interferência**, derrubando a velocidade de ambos.

### Por que 5 GHz e 6 GHz Sofrem Menos?

As bandas de **5 GHz** e **6 GHz** têm dezenas de canais que não se sobrepõem. Assim, é muito mais fácil para roteadores vizinhos trabalharem sem atrapalhar uns aos outros.

</section>

<section id="section-4">

## 4. Segurança Sem Fio: WPA2 vs. WPA3 e Boas Práticas

Como o sinal Wi-Fi viaja pelo ar, qualquer pessoa próxima poderia tentar captá-lo. Por isso usamos protocolos de **criptografia** para embaralhar os dados.

### Evolução da Proteção Wi-Fi

- **WEP e WPA (Obsoletos):** antigos e fáceis de quebrar hoje. **Nunca** devem ser usados.
- **WPA2 (AES / CCMP):** muito usado e ainda seguro para a maioria das redes domésticas quando combinado com uma senha forte.
- **WPA3 (Padrão Atual):** mais resistente a tentativas de adivinhação de senha (ataques de dicionário offline) graças ao protocolo SAE (*Simultaneous Authentication of Equals*) e oferece proteção extra mesmo em redes abertas.

### 5 Boas Práticas de Segurança Wi-Fi

1. **Use WPA3** (ou modo misto WPA2/WPA3 se tiver aparelhos antigos que não aceitam WPA3).
2. **Crie uma senha longa e única** (ex.: frase com 12 ou mais caracteres), evitando datas de nascimento ou números de telefone.
3. **Troque a senha de administrador do roteador** (não deixe o padrão de fábrica como `admin/admin`).
4. **Mantenha o firmware do roteador atualizado** para corrigir falhas de segurança conhecidas.
5. **Crie uma rede separada para visitantes (Guest)** para que aparelhos de terceiros não acessem seus computadores internos.

</section>
