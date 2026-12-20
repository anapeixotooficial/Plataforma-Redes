---
layout: layouts/module.njk
order: 20
moduleId: m20
title: "M20 — Qualidade de Serviço (QoS): Latência, Jitter e Perda"
subtitle: "Por que Chamadas de Voz Travam no Congestionamento e Como Priorizar Tráfego Crítico"
summary: "Aprenda o que são latência (RTT), jitter e perda de pacotes, veja o limite das filas FIFO e entenda como LLQ e CBWFQ protegem voz e PDV."
description: "Módulo 20 — Qualidade de Serviço (QoS): Latência, Jitter e Perda. Entenda métricas de qualidade de rede, filas FIFO, DSCP, LLQ e CBWFQ."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Latência, Jitter e Perda"
    href: "#section-1"
  - label: "O Problema da Fila FIFO"
    href: "#section-2"
  - label: "Como LLQ e CBWFQ Funcionam"
    href: "#section-3"
  - label: "Marcação DSCP na Prática"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Latência, Jitter e Perda de Pacotes

Nem todo problema de rede é "falta de velocidade" (largura de banda). Muitas vezes o link de Internet é rápido, mas uma chamada de vídeo trava ou a maquininha do caixa (**PDV — Ponto de Venda**) demora a aprovar o cartão. Para diagnosticar isso, olhamos três métricas de **Qualidade de Serviço (QoS)**:

### 1. Latência e RTT (Round-Trip Time)

- **Latência** é o tempo que um pacote leva para ir da origem até o destino, medido em **milissegundos (ms)**.
- **RTT (Tempo de Ida e Volta)** é o tempo para o pacote ir até o servidor e a resposta voltar (o valor que aparece no comando `ping`).
- Em chamadas de voz (VoIP), recomenda-se latência de sentido único abaixo de **150 ms** (ITU-T G.114) para manter a conversa natural.

### 2. Jitter (Variação do Atraso)

- **Jitter** mede se os pacotes chegam em ritmo regular ou descompassado.
- Se um pacote chega em 20 ms, o próximo em 110 ms e o outro em 25 ms, o jitter é alto.
- Na voz e no vídeo, jitter alto deixa o som picotado ou "robotizado". O ideal para VoIP é jitter abaixo de **30 ms**.

### 3. Perda de Pacotes (Packet Loss)

- Acontece quando a fila (buffer) de um roteador enche completamente e ele começa a **descartar pacotes**.
- Em downloads de arquivos (TCP), o protocolo reenvia o que sumiu. Em chamadas de voz em tempo real (UDP), o pacote perdido simplesmente desaparece, causando falhas e cortes no áudio.

</section>

<section id="section-2">

## 2. Por que Filas FIFO Prejudicam Voz e PDV?

Quando um roteador recebe mais pacotes do que o link de saída consegue enviar, ele coloca os pacotes em uma fila. Sem QoS configurado, o comportamento padrão é **FIFO (First In, First Out — Primeiro a Entrar, Primeiro a Sair)**.

### O Gargalo do Congestionamento

Imagine que alguém inicia um grande backup na nuvem ou um download pesado de vídeo. Esse download enche o buffer do roteador com centenas de pacotes grandes de 1500 bytes.

Nesse exato segundo, chega um pacotinho pequeno e urgente de uma **chamada de voz** ou de uma **autorização de cartão no PDV**.

- Na fila **FIFO**, o pacote urgente precisa esperar todos os pacotes do download passarem primeiro.
- O resultado é **latência alta**, **jitter elevado** e, se a fila transbordar (*tail drop*), **perda de pacotes** justamente nas aplicações mais importantes da empresa.

**Analogia:** a fila FIFO é um pedágio de pista única onde uma ambulância com sirene ligada fica presa atrás de vinte caminhões de carga.

</section>

<section id="section-3">

## 3. Como LLQ e CBWFQ Priorizam Tráfego Crítico

O **QoS (Quality of Service)** transforma o pedágio de pista única em faixas inteligentes. Dois mecanismos muito usados em roteadores corporativos trabalham juntos:

### CBWFQ (Class-Based Weighted Fair Queueing)

- Separa o tráfego em **classes** (por exemplo: Sistemas/PDV, Navegação comum e Backups).
- Garante uma **porcentagem mínima de banda** para cada classe durante congestionamentos.
- Assim, o backup pode usar a banda livre quando ninguém precisa dela, mas nunca sufoca o sistema de vendas quando a rede lota.

### LLQ (Low Latency Queueing — Fila de Baixa Latência)

- Adiciona uma **fila de prioridade estrita** em cima do CBWFQ, reservada para tráfego sensível a atraso, como **Voz (VoIP)** e telemedicina.
- Sempre que um pacote de voz chega, ele **passa na frente** das outras filas imediatamente, mantendo latência e jitter baixos.
- Para evitar que a voz trave o resto da rede, a fila LLQ possui um limite máximo (policiamento de banda).

<div class="diagram-container">
  <h3>Comparação de Filas em Congestionamento: FIFO vs QoS (LLQ + CBWFQ)</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m20-title svg-m20-desc">
    <title id="svg-m20-title">Comparação entre fila única FIFO e filas com QoS usando LLQ e CBWFQ em momento de congestionamento</title>
    <desc id="svg-m20-desc">Diagrama dividido em duas metades. Na metade superior (Sem QoS — FIFO), pacotes de Backup, Download, Voz e PDV entram todos na mesma fila única e a Voz fica presa atrás do Backup. Na metade inferior (Com QoS — LLQ e CBWFQ), um Classificador separa em três filas: Fila LLQ Prioridade Estrita para Voz, Fila CBWFQ Garantida para PDV e Fila Melhor Esforço para Backup, entregando primeiro Voz e PDV ao link de saída.</desc>
    <defs>
      <marker id="arrow-m20" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <!-- Metade Superior: FIFO -->
    <text x="20" y="24" font-size="13" font-weight="bold" fill="#1a1a1a">1. Sem QoS — Fila Única FIFO (Primeiro a Entrar, Primeiro a Sair)</text>
    <rect x="20" y="34" width="520" height="58" fill="#f5f5f5" stroke="#1a1a1a" stroke-width="2" rx="6"/>

    <rect x="35" y="46" width="95" height="34" fill="#ffcc00" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="82" y="67" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">VOZ (Presa)</text>

    <rect x="142" y="46" width="95" height="34" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="189" y="67" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">PDV (Preso)</text>

    <rect x="250" y="46" width="130" height="34" fill="#666666" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="315" y="67" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">Backup Pesado</text>

    <rect x="392" y="46" width="135" height="34" fill="#666666" stroke="#1a1a1a" stroke-width="1.5" rx="4"/>
    <text x="459" y="67" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">Download Grande</text>

    <path d="M 540 63 L 615 63" stroke="#1a1a1a" stroke-width="3" fill="none" marker-end="url(#arrow-m20)"/>
    <rect x="620" y="34" width="160" height="58" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="700" y="59" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Link Congestionado</text>
    <text x="700" y="77" text-anchor="middle" fill="#ffffff" font-size="11">Voz picota / PDV atrasa</text>

    <!-- Metade Inferior: QoS LLQ + CBWFQ -->
    <text x="20" y="122" font-size="13" font-weight="bold" fill="#1a1a1a">2. Com QoS — Classificação DSCP + Filas LLQ e CBWFQ</text>

    <rect x="20" y="140" width="120" height="96" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="80" y="180" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Classificador</text>
    <text x="80" y="198" text-anchor="middle" fill="#ffffff" font-size="11">Lê DSCP / Porta</text>

    <!-- 3 Filas -->
    <line x1="140" y1="156" x2="185" y2="150" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrow-m20)"/>
    <line x1="140" y1="188" x2="185" y2="188" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrow-m20)"/>
    <line x1="140" y1="220" x2="185" y2="226" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrow-m20)"/>

    <rect x="190" y="135" width="350" height="28" fill="#ffcc00" stroke="#1a1a1a" stroke-width="2" rx="4"/>
    <text x="365" y="153" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">Fila LLQ (Prioridade Estrita): VOZ / DSCP EF — Sai 1º</text>

    <rect x="190" y="173" width="350" height="28" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="4"/>
    <text x="365" y="191" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="11">Fila CBWFQ (Banda Garantida): PDV / ERP — Sai 2º</text>

    <rect x="190" y="211" width="350" height="28" fill="#e6e6e6" stroke="#1a1a1a" stroke-width="2" rx="4"/>
    <text x="365" y="229" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">Fila Padrão (Best Effort): Backups / Downloads — Sobra</text>

    <line x1="540" y1="149" x2="615" y2="174" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrow-m20)"/>
    <line x1="540" y1="187" x2="615" y2="187" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrow-m20)"/>
    <line x1="540" y1="225" x2="615" y2="200" stroke="#1a1a1a" stroke-width="2" marker-end="url(#arrow-m20)"/>

    <rect x="620" y="148" width="160" height="80" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="700" y="178" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Escalonador QoS</text>
    <text x="700" y="196" text-anchor="middle" fill="#ffffff" font-size="11">Voz clara e PDV</text>
    <text x="700" y="213" text-anchor="middle" fill="#ffffff" font-size="11">sempre responsivos</text>

    <text x="20" y="266" font-size="12" fill="#1a1a1a"><tspan font-weight="bold">Nota:</tspan> QoS não cria banda nova, mas garante que o tráfego crítico passe primeiro quando a rede fica cheia.</text>
  </svg>
</div>

</section>

<section id="section-4">

## 4. Como os Roteadores Sabem Quem Tem Prioridade? (DSCP)

Para não precisar inspecionar todo pacote do zero em cada roteador do caminho, as redes usam a arquitetura **DiffServ (Differentiated Services)**, definida na **RFC 2474**.

### O Carimbo DSCP no Cabeçalho IP

Logo na entrada da rede, um switch ou roteador de borda **classifica** e **marca** o pacote usando um campo de **6 bits** no cabeçalho IP chamado **DSCP (Differentiated Services Code Point)**:

- **EF (Expedited Forwarding — DSCP 46):** usado para **Voz em tempo real (VoIP)**, direcionado à fila LLQ.
- **AF (Assured Forwarding — ex.: AF21/AF31):** usado para **sistemas críticos, videoconferência e PDV**, com banda garantida via CBWFQ.
- **BE / DF (Best Effort / Default — DSCP 0):** tráfego comum (downloads, atualizações, navegação geral).

### Limite Importante do QoS

O QoS funciona muito bem **dentro da sua própria rede** (matriz, filiais, enlaces privados MPLS/SD-WAN). Na Internet pública aberta, provedores geralmente ignoram ou zeram marcações DSCP. Ainda assim, aplicar QoS no roteador de saída da sua empresa já evita que um único computador fazendo upload lote o seu link e derrube a ligação de todo o escritório.

</section>
