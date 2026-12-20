---
layout: layouts/module.njk
order: 1
moduleId: m01
title: "M01 — Como a Internet Funciona"
subtitle: "Fundamentos de Redes: Camadas, Protocolos e Roteamento"
summary: "Aprenda sobre camadas de rede, TCP/IP, pacotes, DNS e roteamento com quiz interativo."
description: "Módulo 01 — Como a Internet Funciona. Aprenda sobre camadas de rede, TCP/IP e roteamento com quiz interativo acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "O que é Internet?"
    href: "#section-1"
  - label: "Modelo TCP/IP"
    href: "#section-2"
  - label: "Como os Dados Viajam"
    href: "#section-3"
  - label: "DNS e Roteamento"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. O que é a Internet?

A Internet é uma **rede global de computadores interconectados** que permite comunicação instantânea entre dispositivos em qualquer lugar do mundo. Ela não é controlada por uma única entidade, mas sim por milhões de redes independentes conectadas entre si.

### Um Pouco de História

A Internet começou em 1969 como a ARPANET (Advanced Research Projects Agency Network), um projeto do Departamento de Defesa dos EUA. O objetivo era criar uma rede de comunicação resistente a falhas. Hoje, conecta bilhões de usuários e dispositivos em todo o mundo.

### Três Elementos Fundamentais

- **Dispositivos (Hosts)** — computadores, celulares, servidores, impressoras. Qualquer aparelho com um endereço IP.
- **Infraestrutura de Conexão** — cabos de cobre, fibra ótica, sinais de rádio (WiFi, 4G). O "caminho" pelos quais os dados viajam.
- **Protocolos (Regras)** — TCP, IP, HTTP, DNS. Sem protocolos, nenhum dispositivo saberia como falar com outro.

### Por que a Internet é Importante?

A Internet transformou a comunicação, o comércio, a educação e a forma como vivemos. Segundo dados da PNAD Contínua do IBGE (2023), a grande maioria dos domicílios brasileiros já possui acesso à Internet. No entanto, a acessibilidade digital ainda é um desafio grave: levantamentos do Movimento Web para Todos em parceria com a BigDataCorp apontam que menos de 3% dos sites brasileiros ativos passam em todos os testes automatizados de acessibilidade, deixando a grande maioria das páginas com barreiras para pessoas com deficiência.

</section>

<section id="section-2">

## 2. Modelo TCP/IP (As Camadas da Internet)

A Internet é organizada em **camadas**. Cada camada tem uma função específica e se comunica com as camadas acima e abaixo dela. Esse modelo é chamado de **TCP/IP** e tem 4 camadas:

<div class="layers-container">
  <div class="layer layer-4">
    <h3>Camada 4: Aplicação</h3>
    <p><strong>O que você vê e usa:</strong> navegadores, emails, mensagens instantâneas.</p>
    <p><strong>Protocolos:</strong> HTTP, HTTPS, DNS, FTP, SSH, SMTP (Email), POP3.</p>
    <p><strong>Exemplo:</strong> Quando você acessa Google.com, está usando o protocolo HTTP (ou HTTPS).</p>
  </div>
  <div class="layer layer-3">
    <h3>Camada 3: Transporte</h3>
    <p><strong>O que faz:</strong> Garante que os dados chegam ao programa correto no destino.</p>
    <p><strong>Protocolos:</strong> TCP (confiável, lento) e UDP (rápido, menos confiável).</p>
    <p><strong>Analogia:</strong> TCP é como enviar uma carta registrada (confirmação de entrega). UDP é como gritar na rua (rápido, mas ninguém garante que ouviram).</p>
  </div>
  <div class="layer layer-2">
    <h3>Camada 2: Internet</h3>
    <p><strong>O que faz:</strong> Define como os pacotes são roteados pela rede global.</p>
    <p><strong>Protocolo principal:</strong> IP (IPv4 e IPv6). Cada dispositivo tem um endereço IP único (ex: 192.168.1.1).</p>
    <p><strong>Analogia:</strong> IP é como um endereço de casa. Os roteadores usam esses endereços para saber para onde enviar cada pacote.</p>
  </div>
  <div class="layer layer-1">
    <h3>Camada 1: Enlace de Dados + Física</h3>
    <p><strong>O que faz:</strong> Transmissão física dos dados (cabos, sinais).</p>
    <p><strong>Protocolos:</strong> Ethernet (cabo), WiFi (sem fio), 4G/5G.</p>
    <p><strong>Analogia:</strong> É o "caminho" físico que o pacote percorre — a estrada, o ar, o fio de cobre.</p>
  </div>
</div>

### Encapsulamento: Como as Camadas Trabalham Juntas

Quando você envia uma mensagem pela Internet, cada camada adiciona suas próprias informações (headers) ao pacote. É como enviar uma carta dentro de um envelope, dentro de uma caixa, dentro de um container.

**Exemplo:** Sua mensagem "Olá!" é transformada em:

1. HTTP adiciona: "Isto é um pedido web"
2. TCP adiciona: "Envie para a porta 80"
3. IP adiciona: "Envie para o IP 142.251.41.14"
4. Ethernet adiciona: "Envie pelo WiFi do meu roteador"

</section>

<section id="section-3">

## 3. Como os Dados Viajam Pela Internet

Quando você envia um arquivo de 10 MB para um amigo, ele não viaja como um único bloco. Ele é dividido em **pacotes** pequenos (geralmente 1500 bytes). Cada pacote viaja de forma independente e pode tomar rotas diferentes até o destino.

### Estrutura de um Pacote

Cada pacote tem:

- **Cabeçalho (Header):** Informações sobre origem, destino, tamanho.
- **Dados (Payload):** O conteúdo real (texto, imagem, etc).
- **Rodapé (Trailer):** Verificação de erros (checksum).

### Fluxo Visual dos Dados

<div class="diagram-container">
  <h3>Como um Pacote Viaja de um PC para um Servidor</h3>
  <svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-fluxo-title svg-fluxo-desc">
    <title id="svg-fluxo-title">Fluxo de dados de um computador até um servidor pela Internet</title>
    <desc id="svg-fluxo-desc">Diagrama em cinco etapas da esquerda para a direita: Seu PC (192.168.1.5) envia dados HTTPS ao Roteador local, que encaminha pacotes IP através da nuvem da Internet (múltiplos roteadores) até o Roteador de destino e, por fim, ao Servidor (142.251.41.14) via HTTPS.</desc>
    <rect x="20" y="100" width="100" height="100" fill="#003366" stroke="#000" stroke-width="2" rx="5"/>
    <text x="70" y="145" text-anchor="middle" fill="white" font-weight="bold" font-size="14">Seu PC</text>
    <text x="70" y="165" text-anchor="middle" fill="white" font-size="11">192.168.1.5</text>
    <path d="M 120 150 L 170 150" stroke="#0066cc" stroke-width="3" fill="none" marker-end="url(#arrowhead)"/>
    <text x="145" y="140" text-anchor="middle" font-size="12" fill="#0066cc" font-weight="bold">HTTPS</text>
    <rect x="170" y="100" width="100" height="100" fill="#0066cc" stroke="#000" stroke-width="2" rx="5"/>
    <text x="220" y="150" text-anchor="middle" fill="white" font-weight="bold" font-size="14">Roteador</text>
    <text x="220" y="170" text-anchor="middle" fill="white" font-size="11">Gateway Local</text>
    <path d="M 270 150 L 320 150" stroke="#00aa66" stroke-width="3" fill="none" marker-end="url(#arrowhead)"/>
    <text x="295" y="140" text-anchor="middle" font-size="12" fill="#006644" font-weight="bold">IP</text>
    <ellipse cx="420" cy="150" rx="80" ry="80" fill="#ffcc00" stroke="#000" stroke-width="2" opacity="0.85"/>
    <text x="420" y="140" text-anchor="middle" font-weight="bold" font-size="13" fill="#1a1a1a">Internet</text>
    <text x="420" y="160" text-anchor="middle" font-size="11" fill="#1a1a1a">(Múltiplos</text>
    <text x="420" y="175" text-anchor="middle" font-size="11" fill="#1a1a1a">Roteadores)</text>
    <path d="M 500 150 L 550 150" stroke="#00aa66" stroke-width="3" fill="none" marker-end="url(#arrowhead)"/>
    <text x="525" y="140" text-anchor="middle" font-size="12" fill="#006644" font-weight="bold">IP</text>
    <rect x="550" y="100" width="100" height="100" fill="#0066cc" stroke="#000" stroke-width="2" rx="5"/>
    <text x="600" y="150" text-anchor="middle" fill="white" font-weight="bold" font-size="14">Roteador</text>
    <text x="600" y="170" text-anchor="middle" fill="white" font-size="11">Gateway Destino</text>
    <path d="M 650 150 L 700 150" stroke="#0066cc" stroke-width="3" fill="none" marker-end="url(#arrowhead)"/>
    <text x="675" y="140" text-anchor="middle" font-size="12" fill="#0066cc" font-weight="bold">HTTPS</text>
    <rect x="700" y="100" width="80" height="100" fill="#003366" stroke="#000" stroke-width="2" rx="5"/>
    <text x="740" y="145" text-anchor="middle" fill="white" font-weight="bold" font-size="14">Servidor</text>
    <text x="740" y="165" text-anchor="middle" fill="white" font-size="11">142.251.41.14</text>
    <text x="50" y="250" font-size="12" fill="#1a1a1a"><tspan font-weight="bold">Legenda:</tspan> Cada seta exibe o rótulo do protocolo (HTTPS ou IP) além da cor, sem depender apenas de cor.</text>
    <defs>
      <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#000"/>
      </marker>
    </defs>
  </svg>
</div>

### Timeline: O que Acontece em Milissegundos

1. **Seu PC** prepara os dados com protocolo HTTPS (Camada 4)
2. **TCP** divide em pacotes e adiciona números de sequência (Camada 3)
3. **IP** adiciona seu endereço IP e o do servidor (Camada 2)
4. **WiFi** transmite pelo ar ou Ethernet envia pelo cabo (Camada 1)
5. **Roteador local** recebe e procura a rota para o destino
6. **Pacotes viajam** pela Internet (podem levar caminhos diferentes)
7. **Servidor recebe** todos os pacotes (possivelmente fora de ordem)
8. **TCP no servidor** reordena os pacotes na sequência correta
9. **Servidor responde** pelo mesmo caminho
10. **Seu PC** recebe a resposta completa

**Tempo total:** Geralmente 50–200 milissegundos (0,05 a 0,2 segundos).

</section>

<section id="section-4">

## 4. DNS e Roteamento

### DNS: A Lista Telefônica da Internet

Quando você digita `google.com` no navegador, seu PC não sabe qual é o endereço IP do Google. Então pergunta a um servidor DNS: "Qual é o IP de google.com?"

O servidor DNS responde: "142.251.41.14" e seu navegador se conecta a esse IP.

### Por que Precisamos de DNS?

Humanos não conseguem lembrar de números como `142.251.41.14`. Mas conseguem lembrar de `google.com`. O DNS faz essa tradução automaticamente.

### Hierarquia de Servidores DNS

O DNS funciona em hierarquia:

- **Servidores Raiz (Root):** Conhecem os endereços dos servidores de topo (.com, .br, .org).
- **Servidores de Topo (TLD):** Conhecem os endereços dos provedores de domínio.
- **Servidores de Autoridade:** Conhecem o IP específico do site.
- **Servidores Recursivos:** Seu provedor de Internet. Fazem as perguntas em seu lugar.

### Como Funciona o Roteamento?

Roteadores são como "carteiros inteligentes" da Internet. Quando recebem um pacote:

1. Olham para o endereço IP de destino
2. Consultam sua **tabela de roteamento** (lista de rotas conhecidas)
3. Decidem qual roteador vizinho deve receber o pacote
4. Enviam para frente
5. O próximo roteador repete o processo

**Resultado:** Um pacote pode passar por 10, 20 ou 30 roteadores diferentes até chegar. E o protocolo BGP (Border Gateway Protocol) ajuda grandes redes a escolherem as melhores rotas em tempo real.

</section>
