---
layout: layouts/module.njk
order: 5
moduleId: m05
title: "M05 — Endereçamento MAC e Ethernet"
subtitle: "Como os Dispositivos se Identificam e Trocam Quadros na Rede Local"
summary: "Aprenda o que é o endereço MAC de 48 bits em hexadecimal, a estrutura do quadro Ethernet IEEE 802.3, a tabela CAM do switch e a diferença entre unicast e broadcast."
description: "Módulo 05 — Endereçamento MAC e Ethernet. Entenda endereços MAC, quadros Ethernet IEEE 802.3, tabela MAC do switch e broadcast vs. unicast com quiz acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "O Endereço MAC"
    href: "#section-1"
  - label: "Quadro Ethernet"
    href: "#section-2"
  - label: "Tabela MAC do Switch"
    href: "#section-3"
  - label: "Unicast vs. Broadcast"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. O Endereço MAC: O RG Físico da Placa de Rede

Na **Camada 2 (Enlace de Dados)**, os aparelhos dentro de uma mesma rede local não usam o endereço IP para falar diretamente entre si. Eles usam o **endereço MAC** (*Media Access Control*).

### Como Ele é Formado?

- O endereço MAC tem **48 bits** (6 bytes).
- Para ficar mais fácil de ler, é escrito em **12 dígitos hexadecimais** (números de `0` a `9` e letras de `A` a `F`), divididos em pares:
  - Exemplo: `00:1A:2B:3C:4D:5E`
- **Primeiros 24 bits (3 primeiros pares — OUI):** identificam o **fabricante** da placa de rede.
- **Últimos 24 bits (3 últimos pares):** número de série único daquela placa específica.

### Analogia Prática

Pense no **endereço MAC** como o **número de CPF ou RG** da placa de rede: ele acompanha o aparelho aonde quer que ele vá. Já o **endereço IP** é como o **endereço postal**: muda quando você leva o notebook de casa para a escola.

</section>

<section id="section-2">

## 2. Quadros Ethernet (Padrão IEEE 802.3)

Nas redes locais cabeadas, o padrão dominante é o **Ethernet** (definido pela norma **IEEE 802.3**).

Na Camada 2, o bloco de dados enviado pelo cabo não se chama "pacote" — ele se chama **quadro** (*frame*).

### O que Vai Dentro de um Quadro Ethernet?

1. **Preâmbulo:** avisa a placa receptora que um novo quadro está chegando e sincroniza o tempo.
2. **MAC de Destino (6 bytes):** indica qual placa de rede deve receber o quadro.
3. **MAC de Origem (6 bytes):** indica quem enviou o quadro.
4. **Tipo / EtherType (2 bytes):** diz qual protocolo está dentro dos dados (por exemplo, IPv4 ou IPv6).
5. **Dados / Payload (46 a 1500 bytes):** o pacote IP e as informações das camadas superiores.
6. **FCS (4 bytes):** código de verificação de erros (*Frame Check Sequence*). Se um bit chegou corrompido, o quadro é descartado.

### Estrutura Visual do Quadro Ethernet

<div class="diagram-container">
  <h3>Anatomia de um Quadro Ethernet (IEEE 802.3)</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m05-title svg-m05-desc">
    <title id="svg-m05-title">Campos de um quadro Ethernet padrão IEEE 802.3</title>
    <desc id="svg-m05-desc">Diagrama horizontal mostrando os seis campos sequenciais de um quadro Ethernet: Preâmbulo (8 bytes), MAC de Destino (6 bytes), MAC de Origem (6 bytes), Tipo ou EtherType (2 bytes), Dados ou Payload (46 a 1500 bytes) e FCS para verificação de erros (4 bytes), seguido de uma barra indicando onde fica o cabeçalho, a carga útil e o rodapé.</desc>

    <!-- Título interno -->
    <text x="400" y="30" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="14">Estrutura de um Quadro Ethernet (Camada 2 — Enlace)</text>

    <!-- Campos do Quadro -->
    <!-- Preâmbulo -->
    <rect x="20" y="65" width="95" height="90" fill="#e6f0fa" stroke="#003366" stroke-width="2"/>
    <text x="67" y="102" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Preâmbulo</text>
    <text x="67" y="124" text-anchor="middle" fill="#1a1a1a" font-size="11">8 bytes</text>
    <text x="67" y="142" text-anchor="middle" fill="#1a1a1a" font-size="10">Sincronia</text>

    <!-- MAC Destino -->
    <rect x="115" y="65" width="125" height="90" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="177" y="102" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">MAC Destino</text>
    <text x="177" y="124" text-anchor="middle" fill="#ffffff" font-size="11">6 bytes (48 bits)</text>
    <text x="177" y="142" text-anchor="middle" fill="#ffffff" font-size="10">Para quem vai</text>

    <!-- MAC Origem -->
    <rect x="240" y="65" width="125" height="90" fill="#0066cc" stroke="#1a1a1a" stroke-width="2"/>
    <text x="302" y="102" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">MAC Origem</text>
    <text x="302" y="124" text-anchor="middle" fill="#ffffff" font-size="11">6 bytes (48 bits)</text>
    <text x="302" y="142" text-anchor="middle" fill="#ffffff" font-size="10">Quem enviou</text>

    <!-- Tipo -->
    <rect x="365" y="65" width="85" height="90" fill="#e6f0fa" stroke="#003366" stroke-width="2"/>
    <text x="407" y="102" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Tipo</text>
    <text x="407" y="124" text-anchor="middle" fill="#1a1a1a" font-size="11">2 bytes</text>
    <text x="407" y="142" text-anchor="middle" fill="#1a1a1a" font-size="10">Ex: IPv4/IPv6</text>

    <!-- Dados / Payload -->
    <rect x="450" y="65" width="235" height="90" fill="#f4f6f8" stroke="#003366" stroke-width="2"/>
    <text x="567" y="100" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">Dados (Payload)</text>
    <text x="567" y="122" text-anchor="middle" fill="#1a1a1a" font-size="11">46 a 1500 bytes</text>
    <text x="567" y="142" text-anchor="middle" fill="#1a1a1a" font-size="11">Pacote IP encapsulado</text>

    <!-- FCS -->
    <rect x="685" y="65" width="95" height="90" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="732" y="102" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">FCS</text>
    <text x="732" y="124" text-anchor="middle" fill="#ffffff" font-size="11">4 bytes</text>
    <text x="732" y="142" text-anchor="middle" fill="#ffffff" font-size="10">Checa erros</text>

    <!-- Chaves explicativas abaixo -->
    <line x1="115" y1="175" x2="450" y2="175" stroke="#1a1a1a" stroke-width="2"/>
    <text x="282" y="196" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Cabeçalho Ethernet (14 bytes)</text>

    <line x1="455" y1="175" x2="680" y2="175" stroke="#1a1a1a" stroke-width="2"/>
    <text x="567" y="196" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Carga Útil</text>

    <line x1="685" y1="175" x2="780" y2="175" stroke="#1a1a1a" stroke-width="2"/>
    <text x="732" y="196" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Rodapé</text>

    <!-- Exemplo de MAC -->
    <rect x="20" y="218" width="760" height="44" rx="6" fill="#e6f0fa" stroke="#003366" stroke-width="1.5"/>
    <text x="400" y="245" text-anchor="middle" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Exemplo de MAC:</tspan> 00:1A:2B (OUI do fabricante) + 3C:4D:5E (identificador da placa) = 48 bits em hexadecimal.</text>
  </svg>
</div>

</section>

<section id="section-3">

## 3. Como o Switch Aprende: A Tabela CAM / MAC

Você viu no Módulo 02 que o **switch** entrega os dados apenas na porta certa. Mas como ele sabe qual aparelho está plugado em qual porta?

Ele mantém na memória uma lista chamada **Tabela MAC** (também chamada de **Tabela CAM**, de *Content Addressable Memory*).

### O Passo a Passo do Aprendizado Automático

1. Quando o switch liga, a tabela MAC começa **vazia**.
2. O PC A (plugado na **Porta 1**) envia um quadro para o PC B.
3. O switch olha o **MAC de Origem** do quadro e anota: *"O MAC do PC A está na Porta 1"*.
4. Como ainda não conhece a porta do PC B, ele faz **inundação (*flooding*)**: envia o quadro por todas as outras portas (exceto a Porta 1).
5. O PC B (na **Porta 4**) responde. O switch lê o MAC de Origem da resposta e anota: *"O MAC do PC B está na Porta 4"*.
6. A partir desse momento, toda conversa entre PC A e PC B vai **direto** entre as portas 1 e 4, sem incomodar ninguém.

As entradas expiram após alguns minutos sem uso (*aging*), caso um cabo seja trocado de porta.

</section>

<section id="section-4">

## 4. Unicast vs. Broadcast na Rede Local

Na Camada 2, existem formas diferentes de endereçar um quadro Ethernet:

### Unicast (Um para Um)

- O quadro tem como destino o endereço MAC de **um único dispositivo**.
- Exemplo: seu computador enviando um documento para a impressora da sala.
- Se o switch já conhece a porta do destino, apenas essa porta recebe o quadro.

### Broadcast (Um para Todos)

- O quadro é enviado para **todos os dispositivos da mesma rede local** ao mesmo tempo.
- Ele usa um endereço MAC especial reservado: **`FF:FF:FF:FF:FF:FF`**.
- **Quando isso é útil?** Quando um computador precisa descobrir o MAC de um vizinho (usando o protocolo ARP) ou pedir um IP automático (DHCP).
- **Cuidado:** excesso de tráfego broadcast deixa a rede local lenta, porque todos os aparelhos precisam parar para ler essas mensagens.

### E o Multicast?

Existe também o **multicast** (um para um grupo específico), usado por exemplo em transmissões de vídeo interno ou descoberta de serviços locais.

</section>
