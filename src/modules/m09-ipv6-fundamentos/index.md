---
layout: layouts/module.njk
order: 9
moduleId: m09
title: "M09 — IPv6: Por que e Como Funciona"
subtitle: "128 Bits em Hexadecimal, Abreviação ::, Autoconfiguração SLAAC e Dual-Stack"
summary: "Descubra como o IPv6 resolve o esgotamento de endereços com 128 bits, como ler e abreviar endereços em hexadecimal, e como ele convive com o IPv4."
description: "Módulo 09 — IPv6: Por que e Como Funciona. Aprenda sobre 128 bits (RFC 8200), abreviação ::, SLAAC e dual-stack com quiz interativo acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "128 Bits em Hex"
    href: "#section-1"
  - label: "Abreviação ::"
    href: "#section-2"
  - label: "SLAAC Automático"
    href: "#section-3"
  - label: "Dual-Stack"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. 128 Bits em Hexadecimal (RFC 8200)

Quando ficou claro que o IPv4 de 32 bits não seria suficiente para o mundo inteiro, a IETF criou o **IPv6** (especificado atualmente na **RFC 8200**).

O IPv6 usa **128 bits** por endereço. Isso gera **2¹²⁸** combinações possíveis — cerca de **340 undecilhões** de endereços (o número 34 seguido de 37 zeros).

### Analogia dos Grãos de Areia

Se o IPv4 fosse uma piscina pequena de endereços, o IPv6 seria o oceano inteiro: existem endereços IPv6 suficientes para dar bilhões de IPs para cada grão de areia da Terra.

### Como Escrever 128 Bits Sem Ficar Gigante?

Se escrevêssemos 128 bits em decimal como no IPv4, o endereço seria enorme. Por isso, o IPv6 usa **hexadecimal** (dígitos `0` a `9` e letras `a` a `f`), dividido em **8 blocos de 4 dígitos**, separados por dois-pontos (`:`):

`2001:0db8:0000:0000:0000:0000:0000:0001`

Cada bloco tem **16 bits** (chamado de hexteto ou grupo hexadecimal). Multiplicando 8 grupos × 16 bits, chegamos aos **128 bits**.

</section>

<section id="section-2">

## 2. Como Funciona a Abreviação (`::`)

Escrever tantos zeros cansa e causa erros de digitação. Para facilitar a vida humana, a **RFC 5952** define duas regras simples para encurtar um endereço IPv6:

1. **Cortar zeros à esquerda** de cada bloco:
   - `0db8` vira `db8`
   - `0001` vira `1`
   - `0000` vira `0`
2. **Trocar uma sequência contínua de blocos zerados por `::`** (dois-pontos duplos):
   - Atenção: o símbolo `::` só pode aparecer **uma única vez** no endereço! Se aparecesse duas vezes, o computador não saberia quantos blocos de zeros faltam em cada lado.

<div class="diagram-container">
  <h3>Passo a Passo da Abreviação de um Endereço IPv6</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m09-title svg-m09-desc">
    <title id="svg-m09-title">Etapas de abreviação de um endereço IPv6 de 128 bits</title>
    <desc id="svg-m09-desc">Diagrama em três níveis de cima para baixo mostrando a simplificação do endereço IPv6: primeiro a forma completa 2001:0db8:0000:0000:0000:0000:0000:0001; depois a remoção dos zeros à esquerda resultando em 2001:db8:0:0:0:0:0:1; por fim a substituição dos cinco blocos de zeros por dois-pontos duplos, resultando em 2001:db8::1.</desc>

    <rect x="40" y="20" width="720" height="58" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="400" y="42" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">1. Forma Completa (8 blocos de 4 dígitos hexadecimais = 128 bits)</text>
    <text x="400" y="66" text-anchor="middle" fill="#ffffff" font-size="17" font-weight="bold">2001 : 0db8 : 0000 : 0000 : 0000 : 0000 : 0000 : 0001</text>

    <line x1="400" y1="78" x2="400" y2="106" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrowhead-m09)"/>
    <text x="585" y="97" text-anchor="middle" fill="#1a1a1a" font-size="12" font-weight="bold">Regra 1: remove zeros à esquerda</text>

    <rect x="110" y="110" width="580" height="56" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="400" y="132" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">2. Sem Zeros à Esquerda</text>
    <text x="400" y="154" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="bold">2001 : db8 : 0 : 0 : 0 : 0 : 0 : 1</text>

    <line x1="400" y1="166" x2="400" y2="194" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrowhead-m09)"/>
    <text x="605" y="185" text-anchor="middle" fill="#1a1a1a" font-size="12" font-weight="bold">Regra 2: troca zeros seguidos por ::</text>

    <rect x="200" y="198" width="400" height="56" fill="#eef4fa" stroke="#003366" stroke-width="2" rx="8"/>
    <text x="400" y="220" text-anchor="middle" fill="#1a1a1a" font-size="13" font-weight="bold">3. Forma Abreviada Final (Equivalente)</text>
    <text x="400" y="244" text-anchor="middle" fill="#003366" font-size="22" font-weight="bold">2001:db8::1</text>

    <defs>
      <marker id="arrowhead-m09" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>
  </svg>
</div>

### Um Exemplo Famoso: Loopback em IPv6

No IPv4, o loopback era `127.0.0.1`. No IPv6, o loopback é `0000:0000:0000:0000:0000:0000:0000:0001`. Aplicando a abreviação, ele vira apenas **`::1`**!

</section>

<section id="section-3">

## 3. Autoconfiguração Sem Estado (SLAAC)

Uma grande vantagem do IPv6 é que os aparelhos conseguem criar o próprio endereço IP **sem precisar obrigatoriamente de um servidor DHCP**. Esse recurso se chama **SLAAC** (*Stateless Address Autoconfiguration*, **RFC 4862**).

### Como o SLAAC Funciona em 3 Passos

1. **O roteador anuncia a rede:** O roteador envia periodicamente um aviso (chamado *Router Advertisement*) dizendo: "Ei, esta rede usa o prefixo `2001:db8:abcd:0001::/64`!".
2. **O aparelho cria sua parte:** O celular ou notebook pega esse prefixo de 64 bits e gera sozinho os outros 64 bits finais (seu identificador de interface).
3. **Teste de duplicidade:** Antes de começar a usar o IP, o aparelho pergunta na rede se alguém já está usando esse endereço (DAD — *Duplicate Address Detection*). Se ninguém responder, o IP está pronto para uso.

É como chegar a uma rua onde há uma placa grande com o nome da rua e cada morador escolhe um número de casa livre automaticamente.

</section>

<section id="section-4">

## 4. Convivência Dual-Stack com o IPv4

A Internet não pode "desligar o IPv4 hoje e ligar o IPv6 amanhã". Milhões de sistemas antigos ainda usam apenas IPv4.

Para fazer a transição sem quebrar nada, a técnica mais usada no mundo é o **Dual-Stack** (pilha dupla).

### O que Significa Dual-Stack?

Significa que o mesmo roteador, servidor ou celular **fala os dois idiomas ao mesmo tempo**: possui um endereço IPv4 e um endereço IPv6 configurados simultaneamente.

- Se você acessa um site moderno que suporta IPv6, o navegador prefere usar **IPv6**.
- Se você acessa um site antigo que só tem IPv4, o aparelho usa **IPv4** automaticamente, sem você perceber.

### Por que o IPv6 Também Melhora a Rede?

Além de acabar com a falta de endereços, o IPv6 tem cabeçalho mais simples (facilitando o trabalho dos roteadores), elimina a necessidade de múltiplos níveis de NAT em redes domésticas e traz suporte moderno de autoconfiguração e privacidade de endereço.

</section>
