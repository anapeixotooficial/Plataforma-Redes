---
layout: layouts/module.njk
order: 11
moduleId: m11
title: "M11 — NAT e DHCP: Como Sua Casa Conecta à Internet"
subtitle: "Configuração Automática (DHCP DORA) e Compartilhamento de IP Público (NAT/PAT)"
summary: "Descubra como o DHCP (RFC 2131) entrega IP, máscara, gateway e DNS automaticamente pelo processo DORA e como o NAT/PAT compartilha um único IP público."
description: "Módulo 11 — NAT e DHCP: Como Sua Casa Conecta à Internet. Aprenda DHCP DORA (RFC 2131) e tradução NAT/PAT com diagrama acessível e quiz interativo."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "O que faz o DHCP?"
    href: "#section-1"
  - label: "Processo DORA"
    href: "#section-2"
  - label: "NAT e PAT na Prática"
    href: "#section-3"
  - label: "Tudo Junto em Casa"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. DHCP: A Recepção Automática da Rede (RFC 2131)

Quando você chega na casa de um amigo e digita a senha do Wi-Fi no celular, você nunca precisa digitar manualmente endereço IP, máscara ou DNS. Em segundos, tudo funciona sozinho.

Quem faz essa mágica nos bastidores é o **DHCP** (*Dynamic Host Configuration Protocol*, **RFC 2131**).

### Analogia do Recepcionista de Hotel

Pense no servidor DHCP (que normalmente roda dentro do seu roteador Wi-Fi) como o **recepcionista de um hotel**:

- Quando um hóspede novo chega (seu celular), o recepcionista consulta os quartos vagos e entrega um **cartão de acesso temporário** com tudo pronto.
- Quando o hóspede vai embora e o tempo expira (chamado de **Lease** ou concessão), aquele número pode ser emprestado para outro aparelho.

### As 4 Informações Que o DHCP Entrega

1. **Endereço IP privado:** Ex.: `192.168.1.15` (a identidade do aparelho na rede local).
2. **Máscara de sub-rede:** Ex.: `255.255.255.0` (`/24`).
3. **Gateway padrão:** Ex.: `192.168.1.1` (o IP do roteador que dá saída para a Internet).
4. **Servidor DNS:** Ex.: `1.1.1.1` ou o DNS do provedor (para traduzir nomes de sites).

</section>

<section id="section-2">

## 2. O Processo DORA Passo a Passo

Para conseguir um IP automaticamente, o aparelho (cliente) e o roteador (servidor DHCP) trocam **4 mensagens** fáceis de lembrar pela sigla **DORA**:

1. **D — Discover (Descobrir):** O celular entra na rede e grita em broadcast: *"Tem algum servidor DHCP por aí? Preciso de um IP!"*
2. **O — Offer (Oferecer):** O roteador responde: *"Oi! Posso te emprestar o IP `192.168.1.15` por 24 horas."*
3. **R — Request (Requisitar):** O celular confirma: *"Ótimo, eu aceito o IP `192.168.1.15`!"*
4. **A — Acknowledge / ACK (Confirmar):** O roteador oficializa: *"Combinado! O `192.168.1.15` agora é seu, junto com a máscara, o gateway e o DNS."*

Todo esse diálogo acontece em poucos milissegundos assim que você conecta o cabo ou entra no Wi-Fi.

</section>

<section id="section-3">

## 3. NAT e PAT: 1 IP Público Para Vários Aparelhos

Na sua casa, existem celular, notebook, TV e videogame conectados ao mesmo tempo. Cada um recebeu do DHCP um **IP privado** (`192.168.1.x`). Porém, o provedor de Internet normalmente entrega apenas **1 endereço IP público** para a sua casa inteira.

Como todos navegam ao mesmo tempo usando um único IP público? A resposta é o **NAT** (*Network Address Translation*), na modalidade mais comum chamada **PAT** (*Port Address Translation* ou NAPT, descrita na **RFC 3022**).

### Analogia da Telefonista de Empresa

Imagine uma empresa que tem **um único número de telefone público**, mas 20 funcionários com ramais internos:

- Quando um funcionário liga para fora, a telefonista usa o número principal da empresa e anota qual ramal fez a chamada.
- Quando a resposta volta, ela olha a anotação e encaminha a ligação para o ramal certo.

O roteador faz exatamente isso usando **números de porta**: ele troca o IP privado (`192.168.1.15:52010`) pelo IP público da casa (`203.0.113.5:41001`), guarda essa troca na **Tabela NAT** e, quando a resposta do site chega, devolve ao aparelho exato.

<div class="diagram-container">
  <h3>Como o NAT/PAT Compartilha 1 IP Público na Rede Doméstica</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m11-title svg-m11-desc">
    <title id="svg-m11-title">Tradução NAT/PAT compartilhando um único IP público entre vários aparelhos domésticos</title>
    <desc id="svg-m11-desc">Diagrama da esquerda para a direita mostrando dois dispositivos privados (Celular 192.168.1.15 porta 52010 e Notebook 192.168.1.22 porta 53040) conectados a um Roteador NAT no centro. O roteador traduz ambos para o mesmo IP público 203.0.113.5 usando portas diferentes (41001 e 41002) registradas na Tabela NAT, encaminhando o tráfego para o Servidor na Internet.</desc>

    <rect x="20" y="30" width="185" height="82" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="112" y="56" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="bold">Celular (IP Privado)</text>
    <text x="112" y="78" text-anchor="middle" fill="#ffffff" font-size="13">192.168.1.15</text>
    <text x="112" y="98" text-anchor="middle" fill="#ffffff" font-size="12">Porta origem: 52010</text>

    <rect x="20" y="142" width="185" height="82" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="112" y="168" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="bold">Notebook (IP Privado)</text>
    <text x="112" y="190" text-anchor="middle" fill="#ffffff" font-size="13">192.168.1.22</text>
    <text x="112" y="210" text-anchor="middle" fill="#ffffff" font-size="12">Porta origem: 53040</text>

    <path d="M 205 71 L 285 110" stroke="#003366" stroke-width="3" fill="none" marker-end="url(#arrowhead-m11)"/>
    <path d="M 205 183 L 285 148" stroke="#003366" stroke-width="3" fill="none" marker-end="url(#arrowhead-m11)"/>

    <rect x="290" y="42" width="235" height="170" fill="#eef4fa" stroke="#003366" stroke-width="2" rx="8"/>
    <rect x="290" y="42" width="235" height="40" fill="#0066cc" stroke="#003366" stroke-width="2" rx="8"/>
    <text x="407" y="67" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="bold">Roteador (Tabela NAT/PAT)</text>
    <text x="407" y="106" text-anchor="middle" fill="#1a1a1a" font-size="12" font-weight="bold">IP Público Único: 203.0.113.5</text>
    <text x="407" y="134" text-anchor="middle" fill="#1a1a1a" font-size="12">192.168.1.15:52010 → :41001</text>
    <text x="407" y="158" text-anchor="middle" fill="#1a1a1a" font-size="12">192.168.1.22:53040 → :41002</text>
    <text x="407" y="192" text-anchor="middle" fill="#003366" font-size="11" font-weight="bold">Cada sessão recebe uma porta única</text>

    <path d="M 525 127 L 605 127" stroke="#006644" stroke-width="3" fill="none" marker-end="url(#arrowhead-m11)"/>
    <text x="565" y="114" text-anchor="middle" fill="#006644" font-size="12" font-weight="bold">IP Público</text>

    <rect x="610" y="75" width="170" height="104" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="695" y="106" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="bold">Internet / Site</text>
    <text x="695" y="130" text-anchor="middle" fill="#ffffff" font-size="12">Enxerga apenas:</text>
    <text x="695" y="152" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">203.0.113.5</text>

    <text x="400" y="256" text-anchor="middle" fill="#1a1a1a" font-size="12">Legenda: O roteador substitui o IP privado pelo IP público e usa portas diferentes para devolver cada resposta ao dono certo.</text>

    <defs>
      <marker id="arrowhead-m11" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>
  </svg>
</div>

</section>

<section id="section-4">

## 4. Tudo Junto: Como Sua Casa Conecta em Segundos

Agora que você já conhece **DHCP** e **NAT**, veja como os dois trabalham em equipe toda vez que você liga o celular em casa:

1. **Entrada no Wi-Fi (DHCP DORA):** Seu celular pede configuração e o roteador entrega IP privado (`192.168.1.15`), máscara (`/24`), gateway (`192.168.1.1`) e DNS.
2. **Acesso a um site:** Você abre um site no navegador. O pacote sai do celular com origem `192.168.1.15` em direção ao gateway (`192.168.1.1`).
3. **Saída para a Internet (NAT/PAT):** O roteador anota a conexão na Tabela NAT, troca o IP privado pelo IP público da casa (`203.0.113.5`) e envia o pacote para a Internet.
4. **Retorno da resposta:** O site responde para `203.0.113.5`. O roteador consulta a porta na Tabela NAT, descobre que era o celular e entrega a página na sua tela.

### E o CGNAT dos Provedores?

Como o IPv4 esgotou, muitos provedores de Internet também fazem NAT dentro da própria operadora (chamado **CGNAT**, faixa `100.64.0.0/10`, RFC 6598), compartilhando um mesmo IP público entre várias casas. Com a adoção do **IPv6**, cada aparelho volta a ter endereço único sem depender dessa tradução.

</section>
