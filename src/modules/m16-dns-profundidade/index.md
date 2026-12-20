---
layout: layouts/module.njk
order: 16
moduleId: m16
title: "M16 — DNS em Profundidade: Registros e Cache"
subtitle: "Tipos de registros DNS, tempo de vida (TTL), DNS seguro e falhas na resolução"
summary: "Domine registros A, AAAA, CNAME, MX e TXT, entenda TTL e cache local, conheça DoH/DoT e veja o impacto quando o DNS cai."
description: "Módulo 16 — DNS em Profundidade: Registros e Cache. Aprenda os principais registros DNS, TTL, cache, DoH/DoT e diagnóstico de falhas."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Registros DNS"
    href: "#section-1"
  - label: "TTL e Cache Local"
    href: "#section-2"
  - label: "DNS Seguro (DoH e DoT)"
    href: "#section-3"
  - label: "Quando o DNS Cai"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Os Principais Tipos de Registros DNS

No Módulo 01 vimos que o DNS funciona como a lista telefônica da Internet. Mas ele não guarda apenas endereços de sites: o DNS armazena vários tipos de **registros**, cada um com uma missão específica.

### Os 5 Registros Mais Usados no Dia a Dia

- **A (Address):** Liga um domínio a um endereço **IPv4** (ex.: `exemplo.com` → `93.184.216.34`).
- **AAAA (Quad-A):** Liga um domínio a um endereço **IPv6** (ex.: `2606:2800:220:1:248:1893:25c8:1946`).
- **CNAME (Canonical Name):** Cria um **apelido** que aponta para outro domínio (ex.: `www.exemplo.com` → `exemplo.com`).
- **MX (Mail Exchange):** Indica qual servidor deve receber os **e-mails** daquele domínio.
- **TXT (Text):** Guarda textos livres usados para **verificação de propriedade** de domínio e regras anti-spam (como SPF e DKIM).

**Analogia:** Pense na ficha de uma empresa na agenda: o registro **A/AAAA** é o endereço da loja, o **CNAME** é o nome fantasia, o **MX** é a caixa postal de cartas e o **TXT** são as observações e carimbos oficiais.

</section>

<section id="section-2">

## 2. TTL e Cache Local: Por que o DNS é tão Rápido?

Se o seu computador precisasse perguntar aos servidores globais toda vez que você clica em um link, a Internet ficaria lenta e sobrecarregada. Para evitar isso, o DNS usa **cache** em vários níveis: no navegador, no sistema operacional e no servidor recursivo do provedor.

### O que é TTL (Time To Live)?

Cada resposta DNS vem acompanhada de um número em segundos chamado **TTL (Tempo de Vida)**.

- Exemplo: `TTL = 300` significa *"guarde esta resposta na memória por 300 segundos (5 minutos)"*.
- Enquanto o cronômetro do TTL não zera, o computador responde instantaneamente usando o **cache local**.
- Quando o TTL expira, o dispositivo faz uma nova consulta para pegar possíveis mudanças de IP.

### Diagrama: Fluxo de Cache DNS e TTL

<div class="diagram-container">
  <h3>Como o Cache Local e o TTL Economizam Consultas na Rede</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m16-title svg-m16-desc">
    <title id="svg-m16-title">Fluxo de resolução DNS com cache local, TTL e consulta externa</title>
    <desc id="svg-m16-desc">Diagrama em três blocos horizontais: à esquerda, Seu Dispositivo (Cache Local); no centro, decisão de TTL (Válido vs. Expirado); à direita, Resolvedor Recursivo e Servidor Autoritativo. Quando o TTL ainda é válido (caminho superior sólido), o IP retorna em menos de 1 ms sem sair do PC. Quando o TTL expira (caminho inferior tracejado), a consulta vai ao servidor DNS externo, traz o registro A/AAAA e renova o TTL no cache.</desc>
    <defs>
      <marker id="arrowhead-m16-blue" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#003366"/>
      </marker>
      <marker id="arrowhead-m16-dark" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <!-- Dispositivo -->
    <rect x="20" y="75" width="160" height="110" rx="8" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="100" y="112" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Seu Dispositivo</text>
    <text x="100" y="134" text-anchor="middle" fill="#ffffff" font-size="11">Navegador + SO</text>
    <text x="100" y="156" text-anchor="middle" fill="#ffcc00" font-weight="bold" font-size="11">Cache Local</text>

    <!-- Bloco Decisão TTL -->
    <rect x="255" y="75" width="175" height="110" rx="8" fill="#ffcc00" stroke="#1a1a1a" stroke-width="2"/>
    <text x="342" y="108" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">Está no Cache?</text>
    <text x="342" y="130" text-anchor="middle" fill="#1a1a1a" font-size="12">TTL &gt; 0 segundos?</text>
    <text x="342" y="154" text-anchor="middle" fill="#1a1a1a" font-size="11">(Ex.: 300 s restantes)</text>

    <!-- Servidores DNS -->
    <rect x="555" y="75" width="225" height="110" rx="8" fill="#0066cc" stroke="#1a1a1a" stroke-width="2"/>
    <text x="667" y="110" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Servidor DNS Externo</text>
    <text x="667" y="132" text-anchor="middle" fill="#ffffff" font-size="11">Recursivo → Autoritativo</text>
    <text x="667" y="154" text-anchor="middle" fill="#ffffff" font-size="11">Registros A / AAAA / MX</text>

    <!-- Seta PC -> Decisão -->
    <line x1="180" y1="130" x2="247" y2="130" stroke="#003366" stroke-width="3" marker-end="url(#arrowhead-m16-blue)"/>

    <!-- Caminho SIM (Cache Hit) -->
    <path d="M 342 75 L 342 35 L 100 35 L 100 67" fill="none" stroke="#003366" stroke-width="3" marker-end="url(#arrowhead-m16-blue)"/>
    <rect x="135" y="18" width="190" height="24" rx="4" fill="#eef4fa" stroke="#003366" stroke-width="1"/>
    <text x="230" y="34" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">SIM (Cache): IP em &lt; 1 ms</text>

    <!-- Caminho NÃO (Cache Miss) -->
    <line x1="430" y1="115" x2="547" y2="115" stroke="#1a1a1a" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arrowhead-m16-dark)"/>
    <text x="488" y="106" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">NÃO / Expirou</text>

    <!-- Retorno Servidor -> Cache -->
    <path d="M 667 185 L 667 222 L 100 222 L 100 193" fill="none" stroke="#1a1a1a" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arrowhead-m16-dark)"/>
    <rect x="245" y="208" width="310" height="24" rx="4" fill="#fff9e6" stroke="#1a1a1a" stroke-width="1"/>
    <text x="400" y="224" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">Devolve IP + novo TTL e salva no Cache Local</text>

    <!-- Legenda -->
    <text x="400" y="262" text-anchor="middle" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Nota:</tspan> Linha sólida = resposta local imediata; linha tracejada = busca na rede externa.</text>
  </svg>
</div>

</section>

<section id="section-3">

## 3. DNS Seguro: DoH e DoT

O DNS tradicional (porta 53 UDP) foi criado na década de 1980 **sem criptografia**. Isso significa que, mesmo quando você acessa um site com HTTPS, alguém na mesma rede local pode espiar **quais domínios** você consultou no DNS.

Para aumentar a privacidade e evitar falsificação de respostas, surgiram dois padrões modernos:

- **DoT (DNS over TLS — RFC 7858):** Encapsula as consultas DNS dentro de uma conexão TLS dedicada na **porta 853**.
- **DoH (DNS over HTTPS — RFC 8484):** Envia as consultas DNS criptografadas dentro de requisições HTTPS comuns na **porta 443**, misturando-se ao tráfego web normal.

Hoje, navegadores como Firefox, Chrome e Edge e sistemas móveis modernos já permitem ativar DoH ou DoT com poucos cliques.

</section>

<section id="section-4">

## 4. O Impacto Quando o DNS Cai

Muita gente acha que *"a Internet caiu"* quando na verdade **apenas o servidor DNS parou de responder**.

### O que Acontece na Prática?

- **Sites param de abrir pelo nome:** Digitar `exemplo.com` resulta em erros como *"DNS_PROBE_FINISHED_NXDOMAIN"* ou *"Não foi possível encontrar o endereço IP do servidor"*.
- **A rede física continua funcionando:** Se você tentar acessar um serviço diretamente pelo endereço IP numérico, a conexão pode até responder!
- **Efeito em cascata:** Aplicativos de banco, redes sociais e e-mails dependem de consultas DNS (registros A, AAAA e MX) o tempo todo. Uma queda no DNS de um grande provedor derruba serviços inteiros para milhões de pessoas.

### Como Diagnosticar Rapidamente?

1. Verifique se o problema ocorre em todos os sites ou só em um.
2. Teste se a conexão com um IP público responde enquanto nomes falham.
3. Em caso de falha do DNS do provedor, trocar temporariamente o servidor DNS nas configurações de rede costuma restaurar a navegação imediatamente.

</section>
