---
layout: layouts/module.njk
order: 4
moduleId: m04
title: "M04 — Modelo OSI vs. Modelo TCP/IP"
subtitle: "Comparando as 7 Camadas do OSI com as 4 Camadas do TCP/IP na Prática"
summary: "Entenda as 7 camadas do modelo OSI, compare com o modelo TCP/IP usado na Internet e descubra como usar camadas para diagnosticar falhas de rede."
description: "Módulo 04 — Modelo OSI vs. Modelo TCP/IP. Compare as 7 camadas do OSI com as 4 camadas do TCP/IP e aprenda diagnóstico em camadas com quiz acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Por que Usar Modelos?"
    href: "#section-1"
  - label: "As 7 Camadas do OSI"
    href: "#section-2"
  - label: "OSI vs. TCP/IP"
    href: "#section-3"
  - label: "Diagnóstico na Prática"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Por que Existem Modelos em Camadas?

Fazer dois computadores conversarem exige resolver muitos problemas ao mesmo tempo: eletricidade no cabo, endereço do aparelho, rota até o outro país e exibição da página no navegador.

Para não misturar tudo em um único sistema confuso, engenheiros dividiram a rede em **camadas independentes**. Cada camada tem um papel claro.

### Analogia Prática

Pense na construção de uma casa:

- O pedreiro cuida das paredes (estrutura).
- O eletricista cuida dos fios (energia).
- O pintor cuida das cores (acabamento).

Se a pintura descascar, você não precisa derrubar a parede. Nas redes é igual: você pode trocar o cabo de cobre por Wi-Fi (camada de baixo) sem precisar reescrever o seu navegador (camada de cima).

### Os Dois Grandes Modelos

- **Modelo OSI (7 camadas):** criado pela ISO nos anos 1980 como um mapa didático e de referência universal.
- **Modelo TCP/IP (4 camadas):** nasceu na prática com a própria Internet e é o conjunto de protocolos que realmente roda hoje.

</section>

<section id="section-2">

## 2. As 7 Camadas do Modelo OSI

O modelo **OSI** (*Open Systems Interconnection*) divide a comunicação em **7 camadas**, numeradas de baixo (1) para cima (7):

1. **Camada 1 — Física:** bits no meio físico (cabos, pulsos elétricos, luz na fibra, ondas de rádio).
2. **Camada 2 — Enlace de Dados:** comunicação na mesma rede local usando endereços MAC, quadros Ethernet e switches.
3. **Camada 3 — Rede:** endereçamento lógico (IP) e escolha de rotas entre redes diferentes (roteadores).
4. **Camada 4 — Transporte:** entrega fim a fim entre programas usando portas (TCP para confiabilidade, UDP para rapidez).
5. **Camada 5 — Sessão:** abre, mantém e encerra a "conversa" (sessão) entre duas aplicações.
6. **Camada 6 — Apresentação:** cuida do formato dos dados, compressão e criptografia (por exemplo, transformar dados em formato seguro).
7. **Camada 7 — Aplicação:** interface mais próxima do usuário e dos programas (HTTP, HTTPS, DNS, e-mail).

### Dica para Memorizar (de 1 a 7)

Leia de baixo para cima pensando na viagem do dado: **Física → Enlace → Rede → Transporte → Sessão → Apresentação → Aplicação**.

</section>

<section id="section-3">

## 3. Comparação Prática: OSI (7) vs. TCP/IP (4)

O modelo **TCP/IP** agrupa algumas funções do OSI para ficar mais direto e prático:

- As camadas **7 (Aplicação), 6 (Apresentação) e 5 (Sessão)** do OSI ficam juntas na **Camada de Aplicação** do TCP/IP.
- A camada **4 (Transporte)** tem o mesmo nome nos dois modelos.
- A camada **3 (Rede)** do OSI corresponde à **Camada Internet** do TCP/IP.
- As camadas **2 (Enlace) e 1 (Física)** do OSI costumam ser agrupadas na **Camada de Acesso à Rede (Enlace/Física)** do TCP/IP.

### Mapa Visual Comparativo

<div class="diagram-container">
  <h3>Correspondência entre o Modelo OSI e o Modelo TCP/IP</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m04-title svg-m04-desc">
    <title id="svg-m04-title">Comparação lado a lado entre as 7 camadas do Modelo OSI e as 4 camadas do Modelo TCP/IP</title>
    <desc id="svg-m04-desc">Diagrama em duas colunas: à esquerda, as 7 camadas do modelo OSI (7 Aplicação, 6 Apresentação, 5 Sessão, 4 Transporte, 3 Rede, 2 Enlace, 1 Física); à direita, as 4 camadas equivalentes do TCP/IP (Aplicação agrupando 7 a 5, Transporte equivalente à 4, Internet equivalente à 3, e Acesso à Rede agrupando 2 e 1), com protocolos de exemplo.</desc>

    <!-- Títulos das colunas -->
    <text x="195" y="22" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="14">Modelo OSI (7 Camadas)</text>
    <text x="595" y="22" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="14">Modelo TCP/IP (4 Camadas)</text>

    <!-- OSI 7, 6, 5 -->
    <rect x="40" y="34" width="310" height="28" rx="4" fill="#003366" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="195" y="53" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">7. Aplicação (HTTP, DNS, SMTP)</text>

    <rect x="40" y="65" width="310" height="28" rx="4" fill="#003366" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="195" y="84" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">6. Apresentação (Formato, Criptografia)</text>

    <rect x="40" y="96" width="310" height="28" rx="4" fill="#003366" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="195" y="115" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">5. Sessão (Controle de Diálogo)</text>

    <!-- TCP/IP Aplicação -->
    <line x1="350" y1="79" x2="435" y2="79" stroke="#1a1a1a" stroke-width="2"/>
    <rect x="440" y="34" width="310" height="90" rx="6" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="595" y="72" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">4. Aplicação</text>
    <text x="595" y="94" text-anchor="middle" fill="#ffffff" font-size="12">HTTP, HTTPS, DNS, SSH, SMTP</text>

    <!-- OSI 4 <-> TCP/IP Transporte -->
    <rect x="40" y="131" width="310" height="30" rx="4" fill="#e6f0fa" stroke="#003366" stroke-width="1.5"/>
    <text x="195" y="151" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">4. Transporte (TCP, UDP)</text>
    <line x1="350" y1="146" x2="435" y2="146" stroke="#1a1a1a" stroke-width="2"/>
    <rect x="440" y="131" width="310" height="30" rx="6" fill="#e6f0fa" stroke="#003366" stroke-width="1.5"/>
    <text x="595" y="151" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">3. Transporte (TCP, UDP)</text>

    <!-- OSI 3 <-> TCP/IP Internet -->
    <rect x="40" y="166" width="310" height="30" rx="4" fill="#f4f6f8" stroke="#003366" stroke-width="1.5"/>
    <text x="195" y="186" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">3. Rede (IP, Roteamento)</text>
    <line x1="350" y1="181" x2="435" y2="181" stroke="#1a1a1a" stroke-width="2"/>
    <rect x="440" y="166" width="310" height="30" rx="6" fill="#f4f6f8" stroke="#003366" stroke-width="1.5"/>
    <text x="595" y="186" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">2. Internet (IPv4, IPv6, ICMP)</text>

    <!-- OSI 2 e 1 <-> TCP/IP Acesso à Rede -->
    <rect x="40" y="201" width="310" height="26" rx="4" fill="#003366" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="195" y="219" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">2. Enlace de Dados (Ethernet, MAC)</text>

    <rect x="40" y="230" width="310" height="26" rx="4" fill="#003366" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="195" y="248" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">1. Física (Cabos, Fibra, Rádio)</text>

    <line x1="350" y1="228" x2="435" y2="228" stroke="#1a1a1a" stroke-width="2"/>
    <rect x="440" y="201" width="310" height="55" rx="6" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="595" y="224" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">1. Acesso à Rede (Enlace + Física)</text>
    <text x="595" y="244" text-anchor="middle" fill="#ffffff" font-size="12">Ethernet, Wi-Fi, Cabos e Rádio</text>

    <!-- Legenda -->
    <text x="40" y="274" fill="#1a1a1a" font-size="11"><tspan font-weight="bold">Nota:</tspan> Cada camada exibe seu número, nome e protocolos para leitura clara sem depender apenas de cores.</text>
  </svg>
</div>

</section>

<section id="section-4">

## 4. Por que o Modelo OSI Ajuda Tanto no Diagnóstico?

Mesmo que a Internet use TCP/IP no dia a dia, profissionais de redes falam o tempo todo em **"problema de Camada 1"**, **"Camada 2"** ou **"Camada 3"**.

Isso acontece porque o modelo OSI funciona como um **roteiro de investigação passo a passo** (de baixo para cima) quando a Internet cai:

1. **Camada 1 (Física):** o cabo de rede está plugado? A luz da porta está acesa? O Wi-Fi está ligado?
2. **Camada 2 (Enlace):** o computador se conectou ao switch ou ao Wi-Fi? O endereço MAC aparece na rede local?
3. **Camada 3 (Rede):** o aparelho recebeu um endereço IP válido? Consegue alcançar o roteador (gateway)?
4. **Camada 4 (Transporte):** alguma regra de firewall está bloqueando a porta TCP/UDP do serviço?
5. **Camada 7 (Aplicação):** o navegador, o aplicativo ou o endereço do site (DNS) está correto?

### Exemplo Rápido

Se você consegue abrir vários sites, mas apenas **um aplicativo específico** mostra erro, o problema quase certamente **não é no cabo (Camada 1)** nem no **IP (Camada 3)**. Ele está na **Camada 7 (Aplicação)**. Pensar em camadas economiza tempo e evita chutes.

</section>
