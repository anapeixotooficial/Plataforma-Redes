---
layout: layouts/module.njk
order: 8
moduleId: m08
title: "M08 — Sub-redes e Máscaras CIDR"
subtitle: "Rede vs Host, Notação /24, /25 e /30, Endereço de Rede e Broadcast"
summary: "Aprenda a dividir uma rede em sub-redes usando máscaras CIDR (/24, /25, /30) com exemplos simples e sem matemática assustadora."
description: "Módulo 08 — Sub-redes e Máscaras CIDR. Entenda parte de rede e host, notação CIDR (RFC 4632), endereço de rede e broadcast com quiz acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Rede vs Host"
    href: "#section-1"
  - label: "Notação CIDR"
    href: "#section-2"
  - label: "Rede e Broadcast"
    href: "#section-3"
  - label: "Exemplo Prático"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Parte de Rede vs Parte de Host

Todo endereço IPv4 carrega duas informações juntas: **em qual rede** o aparelho está e **qual é o aparelho** dentro dessa rede.

### Analogia do Bairro e da Casa

Pense no endereço `Rua Azul, Casa 14`:

- **Parte de Rede (`Rua Azul`)**: identifica o grupo inteiro. Todas as casas daquela rua compartilham esse nome.
- **Parte de Host (`Casa 14`)**: identifica um único morador dentro daquela rua.

Na rede de computadores, a **máscara de sub-rede** é a régua que mostra exatamente onde termina a "rua" (rede) e onde começa o "número da casa" (host).

Sem a máscara, o roteador olha para `192.168.10.25` e não sabe se a rede é `192.168.10` ou `192.168`. A máscara elimina essa dúvida.

</section>

<section id="section-2">

## 2. Notação CIDR (`/24`, `/25`, `/30`)

Antigamente, a máscara era escrita apenas em formato longo, como `255.255.255.0`. Com o padrão **CIDR** (*Classless Inter-Domain Routing*, **RFC 4632**), ganhamos uma forma muito mais curta: a **barra seguida de um número**, como **`/24`**.

O número depois da barra diz **quantos dos 32 bits pertencem à rede**. Os bits que sobram pertencem aos hosts (aparelhos).

### Três Prefixos Muito Comuns no Dia a Dia

- **`/24` (máscara `255.255.255.0`)**: 24 bits para rede e 8 bits para hosts. Cabe até **254 aparelhos** utilizáveis. É o padrão da maioria dos roteadores domésticos.
- **`/25` (máscara `255.255.255.128`)**: 25 bits para rede e 7 bits para hosts. Divide um `/24` exatamente ao meio, criando **2 sub-redes** com até **126 aparelhos** cada.
- **`/30` (máscara `255.255.255.252`)**: 30 bits para rede e apenas 2 bits para hosts. Permite só **2 aparelhos** utilizáveis — perfeito para ligar dois roteadores ponto a ponto sem desperdiçar IPs.

<div class="diagram-container">
  <h3>Divisão Visual: Como um /24 se Transforma em Dois /25</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m08-title svg-m08-desc">
    <title id="svg-m08-title">Divisão de uma rede /24 em duas sub-redes /25</title>
    <desc id="svg-m08-desc">Diagrama comparando a rede completa 192.168.10.0/24 na parte superior (do endereço .0 ao .255, com 254 hosts utilizáveis) com sua divisão na parte inferior em duas sub-redes iguais: Sub-rede A 192.168.10.0/25 (.0 a .127, 126 hosts) e Sub-rede B 192.168.10.128/25 (.128 a .255, 126 hosts).</desc>

    <rect x="40" y="25" width="720" height="72" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="400" y="54" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="bold">Rede Original: 192.168.10.0/24 (256 endereços: .0 até .255)</text>
    <text x="400" y="80" text-anchor="middle" fill="#ffffff" font-size="13">Rede: .0 | Hosts úteis: .1 até .254 (254 aparelhos) | Broadcast: .255</text>

    <line x1="220" y1="97" x2="220" y2="132" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrowhead-m08)"/>
    <line x1="580" y1="97" x2="580" y2="132" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrowhead-m08)"/>
    <text x="400" y="122" text-anchor="middle" fill="#1a1a1a" font-size="13" font-weight="bold">Adicionando 1 bit à máscara (/24 vira /25): a rede se divide ao meio</text>

    <rect x="40" y="140" width="345" height="90" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="212" y="166" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="bold">Sub-rede A: 192.168.10.0/25</text>
    <text x="212" y="190" text-anchor="middle" fill="#ffffff" font-size="13">Rede: .0 | Broadcast: .127</text>
    <text x="212" y="213" text-anchor="middle" fill="#ffffff" font-size="13">Hosts úteis: .1 até .126 (126 aparelhos)</text>

    <rect x="415" y="140" width="345" height="90" fill="#eef4fa" stroke="#003366" stroke-width="2" rx="8"/>
    <text x="587" y="166" text-anchor="middle" fill="#1a1a1a" font-size="15" font-weight="bold">Sub-rede B: 192.168.10.128/25</text>
    <text x="587" y="190" text-anchor="middle" fill="#1a1a1a" font-size="13">Rede: .128 | Broadcast: .255</text>
    <text x="587" y="213" text-anchor="middle" fill="#1a1a1a" font-size="13">Hosts úteis: .129 até .254 (126 aparelhos)</text>

    <text x="400" y="260" text-anchor="middle" fill="#1a1a1a" font-size="13">Regra prática: cada +1 no número após a barra dobra a quantidade de sub-redes e corta o tamanho pela metade.</text>

    <defs>
      <marker id="arrowhead-m08" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>
  </svg>
</div>

</section>

<section id="section-3">

## 3. Endereço de Rede e Endereço de Broadcast

Em quase toda sub-rede IPv4, **dois endereços são reservados** e não podem ser colocados em computadores ou celulares:

1. **Primeiro endereço (Endereço de Rede):** É o "nome" da sub-rede. Exemplo: na faixa `192.168.10.0/24`, o endereço `192.168.10.0` identifica a rede inteira.
2. **Último endereço (Endereço de Broadcast):** É o "megafone" da sub-rede. Quando um pacote vai para `192.168.10.255`, todos os aparelhos daquela sub-rede recebem a mensagem ao mesmo tempo.

### Por que Subtraímos 2?

Se uma rede `/24` tem 256 combinações (`.0` até `.255`), tiramos o primeiro (rede) e o último (broadcast). Sobram **254 endereços utilizáveis** (`.1` até `.254`).

Pela mesma regra:

- Um `/25` tem 128 endereços no total → `128 - 2 = 126` hosts utilizáveis.
- Um `/30` tem 4 endereços no total → `4 - 2 = 2` hosts utilizáveis.

</section>

<section id="section-4">

## 4. Exemplo Prático Sem Matemática Assustadora

Imagine uma pequena escola que recebeu a rede `192.168.50.0/24`. A escola quer separar os computadores dos **Professores** dos celulares dos **Alunos**, para aumentar a segurança e o desempenho.

### Passo a Passo Simples

1. **Situação inicial:** Uma rede inteira `/24` vai de `.0` até `.255` (256 números).
2. **Cortando ao meio:** Mudamos a máscara de `/24` para **`/25`**. Metade de 256 é **128**.
3. **Primeira metade (Professores):** `192.168.50.0/25`
   - Endereço de rede: `192.168.50.0`
   - Aparelhos podem usar: `192.168.50.1` até `192.168.50.126`
   - Broadcast: `192.168.50.127`
4. **Segunda metade (Alunos):** `192.168.50.128/25`
   - Endereço de rede: `192.168.50.128`
   - Aparelhos podem usar: `192.168.50.129` até `192.168.50.254`
   - Broadcast: `192.168.50.255`

### O que a Escola Ganhou?

Agora o tráfego de broadcast dos alunos não incomoda os computadores dos professores. Além disso, o roteador pode aplicar regras de firewall diferentes para cada sub-rede. Tudo isso sem precisar comprar uma nova faixa de IPs.

</section>
