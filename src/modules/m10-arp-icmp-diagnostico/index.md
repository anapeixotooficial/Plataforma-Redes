---
layout: layouts/module.njk
order: 10
moduleId: m10
title: "M10 — ARP, ICMP e Diagnóstico (ping e traceroute)"
subtitle: "Traduzindo IP para MAC na Rede Local e Investigando Problemas de Conexão"
summary: "Entenda como o ARP (RFC 826) descobre endereços MAC na rede local, como o ICMP (RFC 792) envia avisos e como ler ping e traceroute passo a passo."
description: "Módulo 10 — ARP, ICMP e Diagnóstico (ping e traceroute). Aprenda ARP (RFC 826), ICMP (RFC 792) e leitura prática de ping e traceroute com quiz acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Protocolo ARP"
    href: "#section-1"
  - label: "Protocolo ICMP"
    href: "#section-2"
  - label: "Lendo o ping"
    href: "#section-3"
  - label: "Lendo o traceroute"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. ARP: Traduzindo IP para MAC na Rede Local (RFC 826)

Dentro da sua rede local (cabo Ethernet ou Wi-Fi), saber apenas o endereço IP do vizinho não basta para entregar o quadro físico. A placa de rede precisa do **endereço MAC** (o identificador físico gravado na placa).

Quem faz essa ponte no IPv4 é o protocolo **ARP** (*Address Resolution Protocol*, **RFC 826**).

### Analogia da Sala de Aula

Imagine que você entrou em uma sala cheia de alunos e precisa entregar um caderno para "João" (o IP), mas não sabe qual é o rosto dele (o MAC).

1. **ARP Request (Broadcast):** Você pergunta em voz alta para a sala inteira: *"Quem aqui é o IP `192.168.1.20`? Qual é o seu MAC?"*
2. **ARP Reply (Unicast):** Apenas o computador que tem `192.168.1.20` responde direto para você: *"Sou eu! Meu MAC é `AA:BB:CC:11:22:33`."*
3. **Tabela ARP (Cache):** Você anota essa resposta na sua **tabela ARP** por alguns minutos para não precisar perguntar de novo a cada pacote.

<div class="diagram-container">
  <h3>Fluxo de Uma Consulta ARP na Rede Local</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m10-title svg-m10-desc">
    <title id="svg-m10-title">Troca de mensagens ARP Request e ARP Reply na rede local</title>
    <desc id="svg-m10-desc">Diagrama com três dispositivos: PC A (192.168.1.10) à esquerda, PC B (192.168.1.20, MAC AA:BB:CC:11:22:33) no topo à direita e PC C (192.168.1.30) abaixo à direita. Uma seta rotulada como 1. ARP Request (Broadcast) sai do PC A para todos os hosts perguntando quem tem 192.168.1.20. Uma seta de volta rotulada como 2. ARP Reply (Unicast) sai apenas do PC B para o PC A informando seu endereço MAC.</desc>

    <rect x="30" y="90" width="175" height="100" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="117" y="122" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="bold">PC A (Origem)</text>
    <text x="117" y="146" text-anchor="middle" fill="#ffffff" font-size="13">IP: 192.168.1.10</text>
    <text x="117" y="168" text-anchor="middle" fill="#ffffff" font-size="12">Precisa do MAC de .20</text>

    <rect x="570" y="25" width="205" height="92" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="672" y="52" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="bold">PC B (Destino)</text>
    <text x="672" y="74" text-anchor="middle" fill="#ffffff" font-size="13">IP: 192.168.1.20</text>
    <text x="672" y="96" text-anchor="middle" fill="#ffffff" font-size="12">MAC: AA:BB:CC:11:22:33</text>

    <rect x="570" y="155" width="205" height="82" fill="#eef4fa" stroke="#003366" stroke-width="2" rx="8"/>
    <text x="672" y="182" text-anchor="middle" fill="#1a1a1a" font-size="14" font-weight="bold">PC C (Outro Host)</text>
    <text x="672" y="204" text-anchor="middle" fill="#1a1a1a" font-size="13">IP: 192.168.1.30</text>
    <text x="672" y="224" text-anchor="middle" fill="#1a1a1a" font-size="12">(Ignora o pedido)</text>

    <path d="M 205 115 L 565 60" stroke="#003366" stroke-width="3" fill="none" marker-end="url(#arrowhead-m10)"/>
    <path d="M 205 155 L 565 190" stroke="#003366" stroke-width="2" stroke-dasharray="6,4" fill="none" marker-end="url(#arrowhead-m10)"/>
    <text x="385" y="52" text-anchor="middle" fill="#003366" font-size="13" font-weight="bold">1. ARP Request (Broadcast para todos)</text>
    <text x="385" y="70" text-anchor="middle" fill="#1a1a1a" font-size="12">"Quem tem 192.168.1.20?"</text>

    <path d="M 565 95 L 210 135" stroke="#006644" stroke-width="3" fill="none" marker-end="url(#arrowhead-m10)"/>
    <text x="390" y="142" text-anchor="middle" fill="#006644" font-size="13" font-weight="bold">2. ARP Reply (Unicast só do PC B)</text>
    <text x="390" y="160" text-anchor="middle" fill="#1a1a1a" font-size="12">"Sou eu! MAC AA:BB:CC:11:22:33"</text>

    <text x="400" y="264" text-anchor="middle" fill="#1a1a1a" font-size="12">Legenda: Linha contínua/tracejada com rótulo de passo diferencia Broadcast (para todos) de Unicast (resposta direta).</text>

    <defs>
      <marker id="arrowhead-m10" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>
  </svg>
</div>

</section>

<section id="section-2">

## 2. ICMP: O Mensageiro de Avisos e Diagnóstico (RFC 792)

O protocolo IP entrega pacotes, mas não avisa sozinho quando algo dá errado no caminho. Para isso existe o **ICMP** (*Internet Control Message Protocol*, **RFC 792**).

Pense no ICMP como o **aviso dos Correios**: ele não carrega sua compra, mas envia bilhetes curtos dizendo "endereço não encontrado", "o prazo expirou" ou "confirmo que estou aqui".

### Mensagens ICMP Mais Importantes

- **Echo Request / Echo Reply:** "Você está aí?" / "Sim, estou aqui!" (é a base do comando `ping`).
- **Destination Unreachable:** Avisa que a rede, o host ou a porta de destino não foi alcançada.
- **Time Exceeded (Tempo Excedido):** Avisa que o contador **TTL** (*Time To Live*, tempo de vida do pacote) chegou a zero antes de alcançar o destino. Isso evita que pacotes fiquem rodando em círculo para sempre na Internet.

</section>

<section id="section-3">

## 3. Como Ler o Comando `ping` Passo a Passo

O **`ping`** é a primeira ferramenta que técnicos de rede usam quando "a Internet caiu". Ele envia pacotes **ICMP Echo Request** e mede quanto tempo leva para receber o **Echo Reply**.

### Exemplo de Saída Real

```text
Disparando 1.1.1.1 com 32 bytes de dados:
Resposta de 1.1.1.1: bytes=32 tempo=18ms TTL=58
Resposta de 1.1.1.1: bytes=32 tempo=19ms TTL=58
Esgotado o tempo limite do pedido.
Resposta de 1.1.1.1: bytes=32 tempo=17ms TTL=58
```

### Como Interpretar Cada Parte

- **`tempo=18ms` (Latência / RTT):** O pacote foi e voltou em 18 milissegundos. Quanto menor, mais rápida é a resposta.
- **`TTL=58`:** Quantos saltos de roteador o pacote ainda podia dar antes de ser descartado.
- **`Esgotado o tempo limite` (Perda de pacotes):** A resposta não chegou. Pode indicar queda na conexão, congestionamento ou um firewall bloqueando ICMP.

### Dica de Diagnóstico em 3 Etapas

1. **`ping 127.0.0.1`:** Testa a sua própria placa de rede.
2. **`ping 192.168.1.1` (seu roteador):** Testa se o Wi-Fi ou cabo local está funcionando.
3. **`ping 1.1.1.1` (IP na Internet):** Testa se o problema está fora da sua casa.

</section>

<section id="section-4">

## 4. Como Ler o Comando `traceroute` (`tracert`)

Enquanto o `ping` diz **se** o destino responde, o **`traceroute`** (no Windows o comando se chama **`tracert`**) mostra **o caminho completo**, roteador por roteador (cada roteador é chamado de **salto** ou *hop*).

### O Truque Inteligente do TTL

1. O `traceroute` envia o primeiro pacote com **`TTL = 1`**. O 1º roteador diminui o TTL para 0, descarta o pacote e devolve um aviso **ICMP Time Exceeded** revelando seu próprio IP.
2. Depois envia um pacote com **`TTL = 2`**. O 2º roteador responde e se revela.
3. Ele repete aumentando o TTL (3, 4, 5...) até chegar ao servidor final.

### Como Ler Uma Linha do `traceroute`

```text
1    2 ms    1 ms    2 ms   192.168.1.1
2   11 ms   12 ms   10 ms   100.64.0.1
3     *       *       *     Esgotado o tempo limite do pedido.
4   24 ms   23 ms   25 ms   1.1.1.1
```

- **Número à esquerda (`1`, `2`, `3`, `4`):** Ordem dos roteadores no trajeto.
- **Três tempos (`ms`):** São três testes feitos em cada salto para medir estabilidade.
- **Asteriscos (`* * *`):** Aquele roteador decidiu não responder a avisos ICMP (comum por segurança). Se o salto seguinte responde normalmente, **não há problema** — o tráfego continuou passando!

</section>
