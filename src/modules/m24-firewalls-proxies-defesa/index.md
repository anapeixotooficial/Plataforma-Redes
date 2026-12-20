---
layout: layouts/module.njk
order: 24
moduleId: m24
title: "M24 — Firewalls, Proxies e Defesa em Profundidade"
subtitle: "Filtragem de Tráfego, Política DROP, Proxies e Camadas de Proteção"
summary: "Entenda como firewalls (filtro de pacotes e stateful), política padrão DROP, servidores proxy e defesa em profundidade protegem uma rede."
description: "Módulo 24 — Firewalls, Proxies e Defesa em Profundidade. Aprenda como filtrar tráfego, usar proxies e combinar camadas de segurança de forma acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "O que é um Firewall?"
    href: "#section-1"
  - label: "Política Padrão DROP"
    href: "#section-2"
  - label: "O Papel do Servidor Proxy"
    href: "#section-3"
  - label: "Defesa em Profundidade"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. O que é um Firewall?

Um **firewall** é uma barreira de controle posicionada entre duas redes (por exemplo, entre a sua rede interna e a Internet) ou instalada no próprio computador. Ele analisa o tráfego que entra e sai e decide o que pode passar e o que deve ser bloqueado.

**Analogia:** Pense em uma portaria de condomínio com uma lista de regras. O porteiro confere quem está entrando, de onde veio e qual apartamento quer visitar antes de abrir o portão.

### Filtro de Pacotes (Stateless) vs. Firewall com Estado (Stateful)

Existem duas formas clássicas de um firewall tomar decisões:

- **Filtro de Pacotes (Stateless / Sem Estado):**
  - Olha cada pacote isoladamente, sem lembrar dos pacotes anteriores.
  - Confere apenas informações básicas do cabeçalho: IP de origem, IP de destino, protocolo (TCP/UDP) e número da porta.
  - É muito rápido, mas pode ser enganado com mais facilidade por pacotes forjados.
- **Firewall com Estado (Stateful):**
  - Mantém uma **tabela de conexões ativas** na memória.
  - Sabe quando o seu computador pediu uma página web e permite automaticamente a resposta daquele servidor, bloqueando respostas inesperadas que ninguém pediu.
  - É o padrão em roteadores domésticos modernos e firewalls corporativos.

*Dica:* Existem também firewalls de aplicação (como **WAF** — *Web Application Firewall*), que inspecionam o conteúdo HTTP/HTTPS para barrar ataques específicos contra sites.

</section>

<section id="section-2">

## 2. Política Padrão DROP (Negar por Padrão)

Em um firewall, as regras são lidas em ordem, de cima para baixo. Quando um pacote não combina com nenhuma regra específica, entra em ação a **política padrão**.

Existem duas abordagens:

- **ALLOW por padrão (Lista de Bloqueio):** Tudo passa, exceto o que está proibido. É perigosa, pois qualquer serviço novo ou ataque desconhecido acaba passando.
- **DROP por padrão (Lista de Permissão / Default Deny):** Tudo é bloqueado, exceto o que foi **explicitamente autorizado**.

### Diferença entre DROP e REJECT

- **DROP (Descartar):** O firewall joga o pacote fora em silêncio, sem avisar quem enviou. Isso dificulta que um invasor descubra quais portas existem na rede.
- **REJECT (Rejeitar):** O firewall bloqueia o pacote e envia uma resposta avisando que a porta está fechada. É útil na rede interna para diagnósticos rápidos.

### Exemplo Prático de Regras

1. Permitir saída na porta 443 (HTTPS) para navegação segura.
2. Permitir consultas ao servidor DNS autorizado.
3. **Regra final padrão:** `DROP` para todo o restante.

</section>

<section id="section-3">

## 3. O Papel do Servidor Proxy

Um **servidor proxy** é um intermediário que fica entre o usuário e os servidores da Internet. Em vez de o seu computador falar diretamente com o site, ele faz o pedido ao proxy, e o proxy busca a resposta por você.

**Analogia:** É como um recepcionista que faz ligações em nome do escritório. Quem está do outro lado vê o número da recepção, não o ramal direto da sua mesa.

### Dois Tipos Muito Comuns

- **Proxy Direto (Forward Proxy):** Fica do lado dos usuários (como em escolas ou empresas). Serve para:
  - Controlar acesso a categorias de sites.
  - Registrar logs de auditoria.
  - Guardar páginas repetidas em **cache** para economizar banda.
- **Proxy Reverso (Reverse Proxy):** Fica na frente dos servidores de um site. Serve para:
  - Esconder os endereços IP reais dos servidores internos.
  - Distribuir o tráfego entre vários servidores (**balanceamento de carga**).
  - Centralizar certificados TLS/HTTPS e proteção contra ataques web.

</section>

<section id="section-4">

## 4. Defesa em Profundidade (Múltiplas Camadas)

Nenhuma ferramenta de segurança é perfeita sozinha. Se uma empresa confia apenas no firewall e um funcionário abre um anexo malicioso por e-mail, o invasor já estará dentro da rede.

A **Defesa em Profundidade** (*Defense in Depth*) resolve isso combinando **várias camadas independentes de proteção**. Se uma camada falhar, a próxima ainda segura ou limita o ataque.

<div class="diagram-container">
  <h3>Defesa em Profundidade: Proteção em Camadas</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m24-title svg-m24-desc">
    <title id="svg-m24-title">Diagrama de defesa em profundidade com múltiplas camadas de proteção</title>
    <desc id="svg-m24-desc">Diagrama horizontal mostrando o tráfego da Internet passando por quatro camadas sucessivas de defesa antes de alcançar os Dados e Servidores: Camada 1 Firewall com política padrão DROP, Camada 2 Proxy ou Filtro de Aplicação, Camada 3 Rede Segmentada e Controle de Acesso (MFA), e Camada 4 Sistema Atualizado com Backup.</desc>
    <defs>
      <marker id="arrow-m24" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 9 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <rect x="18" y="88" width="110" height="84" fill="#fff4cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="73" y="122" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">Internet</text>
    <text x="73" y="142" text-anchor="middle" fill="#1a1a1a" font-size="11">Tráfego externo</text>

    <line x1="128" y1="130" x2="162" y2="130" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m24)"/>

    <rect x="165" y="72" width="130" height="116" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="230" y="102" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Camada 1</text>
    <text x="230" y="124" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Firewall</text>
    <text x="230" y="144" text-anchor="middle" fill="#ffffff" font-size="11">Stateful +</text>
    <text x="230" y="160" text-anchor="middle" fill="#ffffff" font-size="11">Padrão DROP</text>

    <line x1="295" y1="130" x2="327" y2="130" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m24)"/>

    <rect x="330" y="72" width="130" height="116" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="395" y="102" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Camada 2</text>
    <text x="395" y="124" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Proxy / WAF</text>
    <text x="395" y="144" text-anchor="middle" fill="#ffffff" font-size="11">Filtra pedidos</text>
    <text x="395" y="160" text-anchor="middle" fill="#ffffff" font-size="11">e gera logs</text>

    <line x1="460" y1="130" x2="492" y2="130" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m24)"/>

    <rect x="495" y="72" width="130" height="116" fill="#e6f0fa" stroke="#003366" stroke-width="2" rx="6"/>
    <text x="560" y="102" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Camada 3</text>
    <text x="560" y="124" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">Acesso + MFA</text>
    <text x="560" y="144" text-anchor="middle" fill="#1a1a1a" font-size="11">Menor privilégio</text>
    <text x="560" y="160" text-anchor="middle" fill="#1a1a1a" font-size="11">e segmentação</text>

    <line x1="625" y1="130" x2="657" y2="130" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m24)"/>

    <rect x="660" y="72" width="122" height="116" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="721" y="102" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Camada 4</text>
    <text x="721" y="124" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Dados</text>
    <text x="721" y="144" text-anchor="middle" fill="#ffffff" font-size="11">Criptografia,</text>
    <text x="721" y="160" text-anchor="middle" fill="#ffffff" font-size="11">updates e backup</text>

    <text x="400" y="246" text-anchor="middle" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Princípio:</tspan> Se uma camada falhar, as próximas reduzem o alcance do ataque e protegem os dados.</text>
  </svg>
</div>

### Analogia do Castelo Medieval

Um castelo seguro nunca dependia só de uma porta de madeira. Ele combinava fosso, muralha externa, portão levadiço, guardas internos e uma torre trancada para o tesouro. Na rede, **firewall, proxy, segmentação, MFA, atualizações e backups** cumprem exatamente esse papel em conjunto.

</section>
