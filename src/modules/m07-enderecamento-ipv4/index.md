---
layout: layouts/module.njk
order: 7
moduleId: m07
title: "M07 — Endereçamento IPv4 na Prática"
subtitle: "32 Bits, Octetos, IPs Públicos e Privados, Loopback e Esgotamento"
summary: "Entenda como o endereço IPv4 é formado, a diferença entre IP público e privado (RFC 1918), o papel do loopback 127.0.0.1 e por que o IPv4 acabou."
description: "Módulo 07 — Endereçamento IPv4 na Prática. Aprenda sobre 32 bits, 4 octetos, faixas privadas RFC 1918, loopback e esgotamento do IPv4 com quiz acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "32 Bits e Octetos"
    href: "#section-1"
  - label: "Público vs Privado"
    href: "#section-2"
  - label: "Endereços Especiais"
    href: "#section-3"
  - label: "Esgotamento do IPv4"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Como é Formado um Endereço IPv4?

Todo aparelho conectado a uma rede precisa de um **endereço IP** para enviar e receber dados. Pense no IP como o endereço postal da sua casa: sem rua e número, o carteiro não sabe onde entregar a encomenda.

O **IPv4** (Protocolo de Internet versão 4) usa **32 bits** no total. Para facilitar a leitura humana, esses 32 bits são divididos em **4 blocos de 8 bits**, chamados de **octetos**, separados por pontos.

### Os 4 Octetos na Prática

Cada octeto é um número inteiro que vai de **0 até 255**. Por que 255? Porque 8 bits permitem exatamente 256 combinações possíveis (do 0 ao 255).

- **Exemplo válido:** `192.168.1.25` (todos os quatro números estão entre 0 e 255).
- **Exemplo inválido:** `192.168.300.10` (o número 300 não cabe em 8 bits).

<div class="diagram-container">
  <h3>Anatomia de um Endereço IPv4 (32 bits em 4 Octetos)</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m07-title svg-m07-desc">
    <title id="svg-m07-title">Anatomia de um endereço IPv4 de 32 bits dividido em 4 octetos</title>
    <desc id="svg-m07-desc">Diagrama mostrando o endereço 192.168.1.25 dividido em quatro caixas azuis escuras representando os quatro octetos de 8 bits cada: 192 (11000000), 168 (10101000), 1 (00000001) e 25 (00011001). Abaixo, uma barra indica o total de 32 bits e a regra de valores de 0 a 255 por octeto.</desc>

    <rect x="30" y="35" width="160" height="105" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="110" y="62" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">1º Octeto (8 bits)</text>
    <text x="110" y="96" text-anchor="middle" fill="#ffffff" font-size="26" font-weight="bold">192</text>
    <text x="110" y="124" text-anchor="middle" fill="#ffffff" font-size="13">11000000</text>

    <text x="208" y="98" text-anchor="middle" fill="#1a1a1a" font-size="30" font-weight="bold">.</text>

    <rect x="225" y="35" width="160" height="105" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="305" y="62" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">2º Octeto (8 bits)</text>
    <text x="305" y="96" text-anchor="middle" fill="#ffffff" font-size="26" font-weight="bold">168</text>
    <text x="305" y="124" text-anchor="middle" fill="#ffffff" font-size="13">10101000</text>

    <text x="403" y="98" text-anchor="middle" fill="#1a1a1a" font-size="30" font-weight="bold">.</text>

    <rect x="420" y="35" width="160" height="105" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="500" y="62" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">3º Octeto (8 bits)</text>
    <text x="500" y="96" text-anchor="middle" fill="#ffffff" font-size="26" font-weight="bold">1</text>
    <text x="500" y="124" text-anchor="middle" fill="#ffffff" font-size="13">00000001</text>

    <text x="598" y="98" text-anchor="middle" fill="#1a1a1a" font-size="30" font-weight="bold">.</text>

    <rect x="615" y="35" width="160" height="105" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="695" y="62" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">4º Octeto (8 bits)</text>
    <text x="695" y="96" text-anchor="middle" fill="#ffffff" font-size="26" font-weight="bold">25</text>
    <text x="695" y="124" text-anchor="middle" fill="#ffffff" font-size="13">00011001</text>

    <rect x="30" y="168" width="745" height="44" fill="#eef4fa" stroke="#003366" stroke-width="2" rx="6"/>
    <text x="402" y="195" text-anchor="middle" fill="#1a1a1a" font-size="15" font-weight="bold">Total: 8 + 8 + 8 + 8 = 32 bits (cada octeto aceita números de 0 a 255)</text>

    <text x="402" y="246" text-anchor="middle" fill="#1a1a1a" font-size="13">Legenda: Formato decimal com pontos facilita a leitura; internamente o computador usa apenas zeros e uns.</text>
  </svg>
</div>

</section>

<section id="section-2">

## 2. IP Público vs IP Privado (RFC 1918)

Nem todo endereço IP aparece diretamente na Internet. Existem dois grandes tipos de IPv4: o **IP público** e o **IP privado**.

### Analogia do Condomínio

Imagine um condomínio com 50 apartamentos:

- **IP Público** é o endereço da portaria na rua (por exemplo, Rua das Flores, 500). Ele é único na cidade inteira.
- **IP Privado** é o número interno do apartamento (Apartamento 101, 102, 103). Vários condomínios diferentes podem ter um "Apartamento 101" sem causar confusão.

### As Três Faixas Privadas (RFC 1918)

A norma técnica **RFC 1918** reservou três blocos exclusivos para redes internas (casas, escolas e empresas). Esses endereços **não são roteados na Internet pública**:

- **`10.0.0.0` até `10.255.255.255`** — Muito usado em grandes empresas, universidades e operadoras.
- **`172.16.0.0` até `172.31.255.255`** — Comum em redes corporativas médias e ambientes de nuvem.
- **`192.168.0.0` até `192.168.255.255`** — O mais famoso em roteadores domésticos e pequenos escritórios.

Por isso o seu celular em casa pode ter o IP `192.168.0.15` ao mesmo tempo em que o celular do seu vizinho também usa `192.168.0.15`. Cada rede interna é separada.

</section>

<section id="section-3">

## 3. Endereços Especiais: Loopback e Link-Local

Alguns endereços IPv4 têm funções reservadas e nunca devem ser atribuídos normalmente a dispositivos comuns na rede.

### Loopback (`127.0.0.1` ou `localhost`)

A faixa `127.0.0.0/8` (especialmente o endereço **`127.0.0.1`**) serve para o computador **conversar consigo mesmo**.

- **Para que serve?** Para testar se a placa de rede e o sistema TCP/IP estão funcionando, mesmo sem cabo ou Wi-Fi.
- **Uso no dia a dia:** Desenvolvedores acessam `127.0.0.1` (ou `localhost`) para abrir sites e sistemas que estão rodando apenas na própria máquina.

### Endereços Link-Local / APIPA (`169.254.x.x`)

Quando um computador tenta pegar um IP automático do roteador e não recebe resposta, o sistema escolhe sozinho um endereço na faixa **`169.254.0.0` a `169.254.255.255`** (RFC 3927).

Se você vir um IP começando com `169.254`, isso é um sinal clássico de alerta: o aparelho está sem comunicação com o servidor que distribui IPs (DHCP) e provavelmente não acessará a Internet.

### O Endereço `0.0.0.0`

O endereço `0.0.0.0` significa "endereço não especificado" ou "todas as interfaces". Ele aparece quando um aparelho acabou de ligar e ainda está pedindo um IP, ou em tabelas de roteamento para indicar a rota padrão.

</section>

<section id="section-4">

## 4. Por que o IPv4 Esgotou?

Com 32 bits, a matemática do IPv4 impõe um limite fixo: existem exatamente **2³² = 4.294.967.296** (cerca de 4,3 bilhões) de endereços possíveis no mundo inteiro.

### Um Limite Pequeno Para o Mundo Atual

Quando o IPv4 foi desenhado no início dos anos 1980 (RFC 791), 4,3 bilhões parecia infinito. Afinal, existiam poucos computadores no planeta.

Hoje o cenário é completamente diferente:

1. **Mais de 8 bilhões de pessoas** vivem na Terra.
2. **Vários aparelhos por pessoa:** cada usuário tem celular, notebook, TV conectada, relógio inteligente e sensores (IoT).
3. **Blocos reservados:** parte dos 4,3 bilhões não pode ser usada na Internet pública (como loopback, multicast e faixas privadas).

### O que Foi Feito Quando Acabou?

Os estoques centrais de IPv4 livre da IANA acabaram em 2011, e os registros regionais (como o LACNIC na América Latina) também esgotaram suas reservas livres nos anos seguintes.

Para manter a Internet funcionando, a engenharia de redes adotou duas respostas principais:

- **Solução de curto prazo:** Reaproveitar IPs usando faixas privadas (RFC 1918) junto com tradução de endereços (**NAT**), permitindo que dezenas ou centenas de aparelhos compartilhem um único IP público.
- **Solução definitiva:** Migrar para o **IPv6**, que usa 128 bits e oferece endereços suficientes para cada aparelho ter seu próprio IP único.

</section>
