---
layout: layouts/module.njk
order: 19
moduleId: m19
title: "M19 — VLANs e Segmentação de Redes"
subtitle: "Dividindo Um Switch Físico em Várias Redes Lógicas Seguras"
summary: "Entenda o padrão IEEE 802.1Q, por que separar visitantes, financeiro e servidores e a diferença entre portas access e trunk."
description: "Módulo 19 — VLANs e Segmentação de Redes. Aprenda como funcionam VLANs (IEEE 802.1Q), domínios de broadcast e portas access vs trunk."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "O que é uma VLAN?"
    href: "#section-1"
  - label: "Por que Segmentar?"
    href: "#section-2"
  - label: "Portas Access vs Trunk"
    href: "#section-3"
  - label: "Comunicação Entre VLANs"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. O que é uma VLAN (IEEE 802.1Q)?

Uma **VLAN (Virtual Local Area Network — Rede Local Virtual)** permite dividir **um único switch físico** em várias redes independentes, configuradas por software.

Mesmo que dois computadores estejam ligados lado a lado no mesmo switch, se eles estiverem em VLANs diferentes, eles **não se enxergam diretamente** na Camada 2 (Enlace).

### Como o Switch Sabe Qual Pacote é de Qual VLAN?

O padrão **IEEE 802.1Q** adiciona uma pequena etiqueta (**tag**) de **4 bytes** no cabeçalho do quadro Ethernet. Dentro dessa etiqueta existe o **VLAN ID (VID)** de 12 bits, que identifica a qual rede lógica aquele quadro pertence (valores usuais de **1 a 4094**).

**Analogia:** imagine um prédio comercial com um único elevador físico (o switch). Cada andar tem um crachá diferente: visitantes vão só ao térreo (VLAN 10), o financeiro vai ao 2º andar (VLAN 20) e os servidores ficam no 3º andar trancado (VLAN 30). Todos usam o mesmo prédio, mas cada grupo fica isolado.

</section>

<section id="section-2">

## 2. Por que Separar Visitantes, Financeiro e Servidores?

Colocar todos os aparelhos da empresa ou da escola na mesma rede plana traz dois grandes problemas: **insegurança** e **excesso de tráfego broadcast**.

### 1. Segurança e Contenção de Falhas

- **VLAN 10 — Visitantes:** celulares de clientes ou convidados só precisam acessar a Internet. Eles não devem enxergar o computador do caixa nem os arquivos internos.
- **VLAN 20 — Financeiro:** computadores de folha de pagamento e notas fiscais ficam separados para evitar acesso indevido.
- **VLAN 30 — Servidores:** bancos de dados e sistemas internos ficam em uma VLAN protegida, acessada apenas por regras rígidas de firewall.

Se um celular na VLAN de Visitantes pegar um vírus, o malware não consegue varrer diretamente as máquinas do Financeiro.

### 2. Menos Broadcast e Melhor Desempenho

Em uma rede Ethernet sem VLANs, toda mensagem de **broadcast** (como pedidos ARP gritando *"quem tem este IP?"*) é entregue para **todos** os computadores ligados ao switch.

Cada VLAN cria o seu próprio **domínio de broadcast**. O barulho de rede da VLAN 10 não atrapalha o desempenho da VLAN 30.

### 3. Economia de Equipamentos

Sem VLANs, você precisaria comprar 3 switches físicos separados (um para cada setor). Com VLANs, 1 switch gerenciável resolve tudo com organização e custo menor.

</section>

<section id="section-3">

## 3. Portas Access vs Portas Trunk

Em um switch gerenciável, as portas são configuradas em dois modos principais:

### Porta Access (Acesso)

- Conecta **dispositivos finais** (computadores, impressoras, câmeras IP, caixas).
- Pertence a **apenas uma VLAN** (por exemplo, só VLAN 20).
- O computador não precisa saber nada sobre 802.1Q: o switch remove a etiqueta antes de entregar o quadro ao PC e coloca a etiqueta quando o PC envia dados.

### Porta Trunk (Tronco)

- Conecta **um switch a outro switch** ou um switch a um roteador/firewall.
- Transporta quadros de **várias VLANs pelo mesmo cabo físico** ao mesmo tempo.
- Mantém a etiqueta **IEEE 802.1Q** em cada quadro para que o switch do outro lado saiba exatamente se aquele pacote é da VLAN 10, 20 ou 30.

<div class="diagram-container">
  <h3>Segmentação com VLANs: Portas Access e Cabo Trunk (IEEE 802.1Q)</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m19-title svg-m19-desc">
    <title id="svg-m19-title">Diagrama de VLANs mostrando portas Access separadas e enlace Trunk 802.1Q entre dois switches</title>
    <desc id="svg-m19-desc">À esquerda, três equipamentos ligados ao Switch A em portas Access: Visitante (VLAN 10), Financeiro (VLAN 20) e Servidor (VLAN 30). No centro, um único cabo Trunk com etiquetas IEEE 802.1Q liga o Switch A ao Switch B. À direita, o Switch B entrega cada VLAN em sua porta Access correspondente: Wi-Fi Visitantes (VLAN 10), PC Contábil (VLAN 20) e Backup (VLAN 30).</desc>

    <!-- Dispositivos Esquerda -->
    <rect x="15" y="20" width="135" height="52" fill="#ffcc00" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="82" y="42" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Visitante</text>
    <text x="82" y="60" text-anchor="middle" fill="#1a1a1a" font-size="11">VLAN 10 (Access)</text>

    <rect x="15" y="95" width="135" height="52" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="82" y="117" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Financeiro</text>
    <text x="82" y="135" text-anchor="middle" fill="#ffffff" font-size="11">VLAN 20 (Access)</text>

    <rect x="15" y="170" width="135" height="52" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="82" y="192" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Servidor</text>
    <text x="82" y="210" text-anchor="middle" fill="#ffffff" font-size="11">VLAN 30 (Access)</text>

    <!-- Linhas Access Esquerda -->
    <line x1="150" y1="46" x2="215" y2="85" stroke="#1a1a1a" stroke-width="2"/>
    <line x1="150" y1="121" x2="215" y2="121" stroke="#1a1a1a" stroke-width="2"/>
    <line x1="150" y1="196" x2="215" y2="155" stroke="#1a1a1a" stroke-width="2"/>

    <!-- Switch A -->
    <rect x="215" y="55" width="115" height="130" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="272" y="105" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Switch A</text>
    <text x="272" y="127" text-anchor="middle" fill="#ffffff" font-size="11">Adiciona tag</text>
    <text x="272" y="145" text-anchor="middle" fill="#ffffff" font-size="11">802.1Q no Trunk</text>

    <!-- Cabo Trunk -->
    <line x1="330" y1="120" x2="470" y2="120" stroke="#0066cc" stroke-width="6"/>
    <rect x="342" y="72" width="116" height="36" fill="#e6f2ff" stroke="#0066cc" stroke-width="2" rx="4"/>
    <text x="400" y="88" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">PORTA TRUNK</text>
    <text x="400" y="102" text-anchor="middle" fill="#1a1a1a" font-size="10">VLAN 10 + 20 + 30</text>
    <text x="400" y="142" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">Etiquetas IEEE 802.1Q</text>

    <!-- Switch B -->
    <rect x="470" y="55" width="115" height="130" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="527" y="105" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Switch B</text>
    <text x="527" y="127" text-anchor="middle" fill="#ffffff" font-size="11">Lê tag e entrega</text>
    <text x="527" y="145" text-anchor="middle" fill="#ffffff" font-size="11">na VLAN certa</text>

    <!-- Linhas Access Direita -->
    <line x1="585" y1="85" x2="650" y2="46" stroke="#1a1a1a" stroke-width="2"/>
    <line x1="585" y1="121" x2="650" y2="121" stroke="#1a1a1a" stroke-width="2"/>
    <line x1="585" y1="155" x2="650" y2="196" stroke="#1a1a1a" stroke-width="2"/>

    <!-- Dispositivos Direita -->
    <rect x="650" y="20" width="135" height="52" fill="#ffcc00" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="717" y="42" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Wi-Fi Convidado</text>
    <text x="717" y="60" text-anchor="middle" fill="#1a1a1a" font-size="11">VLAN 10 (Access)</text>

    <rect x="650" y="95" width="135" height="52" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="717" y="117" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">PC Contábil</text>
    <text x="717" y="135" text-anchor="middle" fill="#ffffff" font-size="11">VLAN 20 (Access)</text>

    <rect x="650" y="170" width="135" height="52" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="717" y="192" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Servidor Backup</text>
    <text x="717" y="210" text-anchor="middle" fill="#ffffff" font-size="11">VLAN 30 (Access)</text>

    <text x="15" y="255" font-size="12" fill="#1a1a1a"><tspan font-weight="bold">Legenda:</tspan> Portas Access atendem 1 VLAN cada; o cabo Trunk carrega múltiplas VLANs marcadas com etiquetas 802.1Q.</text>
  </svg>
</div>

</section>

<section id="section-4">

## 4. Como VLANs Diferentes Conversam Quando Precisam?

Como cada VLAN é uma rede lógica separada, um computador da **VLAN 20 (Financeiro)** só consegue falar com o sistema na **VLAN 30 (Servidores)** se houver um equipamento de **Camada 3 (Rede)** no meio do caminho:

- Um **roteador** (muitas vezes usando a técnica *Router-on-a-Stick* por uma porta trunk), ou
- Um **switch Camada 3** (switch com função de roteamento inter-VLAN), ou
- Um **firewall** que roteia e aplica regras de permissão entre as VLANs.

### O Grande Benefício do Roteamento Inter-VLAN

Quando o tráfego entre setores obrigatoriamente passa pelo roteador ou firewall, o administrador ganha controle total. Por exemplo:

- **Financeiro (VLAN 20) -> Servidores (VLAN 30):** permitido apenas na porta HTTPS do sistema financeiro.
- **Visitantes (VLAN 10) -> Financeiro (VLAN 20):** bloqueado totalmente.
- **Visitantes (VLAN 10) -> Internet:** permitido com limite de velocidade.

Assim, a segmentação por VLANs se torna a base da segurança moderna em redes locais corporativas e escolares.

</section>
