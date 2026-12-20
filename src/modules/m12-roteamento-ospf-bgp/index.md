---
layout: layouts/module.njk
order: 12
moduleId: m12
title: "M12 — Roteamento Estático vs. Dinâmico (OSPF e BGP)"
subtitle: "Como roteadores escolhem caminhos dentro de uma rede e pela Internet"
summary: "Entenda tabela de roteamento, rotas estáticas e dinâmicas, OSPF dentro de empresas e BGP entre provedores."
description: "Módulo 12 — Roteamento Estático vs. Dinâmico (OSPF e BGP). Aprenda como roteadores decidem rotas internas e globais com diagrama acessível e quiz."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Tabela de Roteamento"
    href: "#section-1"
  - label: "Estático vs. Dinâmico"
    href: "#section-2"
  - label: "OSPF na Rede Interna"
    href: "#section-3"
  - label: "BGP na Internet"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. O que é a Tabela de Roteamento?

Quando um pacote chega a um roteador, ele precisa decidir rapidamente por qual porta vai sair. Para tomar essa decisão, o roteador consulta sua **tabela de roteamento**.

Pense na tabela de roteamento como um **quadro de placas em uma rodovia**. Cada linha indica um destino e mostra qual saída leva mais perto dele.

### O que Existe em Cada Linha da Tabela?

- **Rede de destino:** O bloco de endereços IP que se deseja alcançar (por exemplo, `10.0.2.0/24`).
- **Próximo salto (Next Hop):** O endereço IP do próximo roteador no caminho.
- **Interface de saída:** A porta física ou lógica por onde o pacote deve ser enviado.
- **Métrica (Custo):** Um número que indica o quão bom é aquele caminho. Quanto menor o custo, melhor.

### Rota Padrão (Default Route)

Um roteador doméstico não conhece todas as redes do planeta. Por isso, ele usa uma **rota padrão** (`0.0.0.0/0` no IPv4). Ela funciona como a placa *"Outros destinos: siga para o provedor"*.

</section>

<section id="section-2">

## 2. Roteamento Estático vs. Dinâmico

Existem duas formas principais de preencher a tabela de roteamento: manualmente (estático) ou automaticamente (dinâmico).

### Roteamento Estático (Manual)

No roteamento estático, uma pessoa administradora digita cada rota no equipamento.

- **Vantagens:** Simples em redes pequenas, gasta pouca memória e dá controle total sobre o caminho.
- **Desvantagens:** Se um cabo romper, o roteador não descobre sozinho um desvio. Alguém precisa corrigir manualmente.
- **Analogia:** É como imprimir um mapa de papel com um trajeto fixo. Se a rua fechar por obra, o papel não muda sozinho.

### Roteamento Dinâmico (Automático)

No roteamento dinâmico, os roteadores conversam entre si usando protocolos especializados. Eles trocam informações sobre quais caminhos existem e quais estão funcionando.

- **Vantagens:** Se um enlace cair, a rede recalcula um caminho alternativo em segundos. Cresce bem em redes grandes.
- **Desvantagens:** Exige mais configuração inicial e consome um pouco mais de processamento e banda para trocar avisos.
- **Analogia:** É como um aplicativo de GPS com trânsito ao vivo. Quando uma avenida bloqueia, ele calcula o desvio automaticamente.

</section>

<section id="section-3">

## 3. IGP e OSPF: Roteamento Dentro de uma Organização

Redes grandes são divididas em **Sistemas Autônomos (AS)**. Um Sistema Autônomo é um conjunto de redes sob a mesma administração, como uma universidade, um banco ou um provedor de Internet.

Para rotear pacotes **dentro** do mesmo Sistema Autônomo, usamos protocolos internos chamados **IGP (Interior Gateway Protocol)**. O mais famoso deles é o **OSPF (Open Shortest Path First)**, padronizado na RFC 2328.

### Como o OSPF Funciona na Prática?

- **Mapa completo da rede:** Cada roteador OSPF conhece o estado dos enlaces (cabos e velocidades) da sua área. Por isso, ele é chamado de protocolo de **estado de enlace (link-state)**.
- **Cálculo do menor custo:** Usando o algoritmo de Dijkstra, cada roteador calcula o caminho de menor custo. Enlaces mais rápidos (como fibra de 10 Gbps) recebem custo menor do que enlaces lentos.
- **Recuperação rápida:** Se um cabo de fibra se rompe, o roteador avisa os vizinhos e todos atualizam suas tabelas rapidamente.

### Quando Usar OSPF?

O OSPF é ideal para empresas, campi universitários e data centers que têm vários roteadores interligados e precisam de alta disponibilidade sem intervenção manual constante.

</section>

<section id="section-4">

## 4. EGP e BGP: A Cola da Internet Global

Enquanto o OSPF organiza os caminhos **dentro** de uma organização, precisamos de outro protocolo para ligar uma organização à outra na Internet. Esse papel é dos protocolos externos, chamados **EGP (Exterior Gateway Protocol)**.

Na Internet moderna, o protocolo externo padrão é o **BGP (Border Gateway Protocol)**, definido na RFC 4271.

### OSPF vs. BGP em um Único Diagrama

<div class="diagram-container">
  <h3>OSPF dentro dos Sistemas Autônomos e BGP entre eles</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m12-title svg-m12-desc">
    <title id="svg-m12-title">Comparação entre roteamento interno OSPF e roteamento externo BGP</title>
    <desc id="svg-m12-desc">Diagrama mostrando dois Sistemas Autônomos: à esquerda o AS 65001 (Universidade) com roteadores internos ligados por OSPF (IGP); à direita o AS 65002 (Provedor) também usando OSPF internamente. Entre os dois roteadores de borda há uma ligação destacada rotulada BGP (EGP) para troca de rotas entre organizações.</desc>
    <defs>
      <marker id="arrowhead-m12" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <!-- AS 65001 -->
    <rect x="20" y="30" width="310" height="190" rx="10" fill="#eef4fa" stroke="#003366" stroke-width="2"/>
    <text x="175" y="55" text-anchor="middle" fill="#003366" font-weight="bold" font-size="14">AS 65001 — Universidade (IGP)</text>

    <rect x="45" y="95" width="90" height="55" rx="6" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="90" y="120" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Roteador A</text>
    <text x="90" y="138" text-anchor="middle" fill="#ffffff" font-size="11">Interno</text>

    <rect x="215" y="95" width="95" height="55" rx="6" fill="#003366" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="262" y="120" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Borda 1</text>
    <text x="262" y="138" text-anchor="middle" fill="#ffffff" font-size="11">Saída AS</text>

    <line x1="135" y1="122" x2="215" y2="122" stroke="#0066cc" stroke-width="3"/>
    <text x="175" y="112" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">OSPF</text>
    <text x="175" y="185" text-anchor="middle" fill="#1a1a1a" font-size="11">Menor custo interno</text>

    <!-- AS 65002 -->
    <rect x="470" y="30" width="310" height="190" rx="10" fill="#eef4fa" stroke="#003366" stroke-width="2"/>
    <text x="625" y="55" text-anchor="middle" fill="#003366" font-weight="bold" font-size="14">AS 65002 — Provedor (IGP)</text>

    <rect x="490" y="95" width="95" height="55" rx="6" fill="#003366" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="537" y="120" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Borda 2</text>
    <text x="537" y="138" text-anchor="middle" fill="#ffffff" font-size="11">Entrada AS</text>

    <rect x="665" y="95" width="90" height="55" rx="6" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="710" y="120" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="12">Roteador B</text>
    <text x="710" y="138" text-anchor="middle" fill="#ffffff" font-size="11">Interno</text>

    <line x1="585" y1="122" x2="665" y2="122" stroke="#0066cc" stroke-width="3"/>
    <text x="625" y="112" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">OSPF</text>
    <text x="625" y="185" text-anchor="middle" fill="#1a1a1a" font-size="11">Menor custo interno</text>

    <!-- BGP Link -->
    <line x1="310" y1="122" x2="482" y2="122" stroke="#1a1a1a" stroke-width="3.5" stroke-dasharray="8 4" marker-end="url(#arrowhead-m12)"/>
    <rect x="348" y="88" width="104" height="24" rx="4" fill="#ffcc00" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="400" y="104" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">BGP (EGP)</text>
    <text x="400" y="148" text-anchor="middle" fill="#1a1a1a" font-size="11">Políticas entre AS</text>

    <!-- Legenda -->
    <text x="400" y="255" text-anchor="middle" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Resumo:</tspan> OSPF (linha sólida) roteia dentro de cada rede; BGP (linha tracejada) conecta redes independentes.</text>
  </svg>
</div>

### Por que o BGP é Diferente do OSPF?

- **Foco em políticas, não só velocidade:** Provedores escolhem rotas BGP levando em conta contratos comerciais, custos de tráfego e regras de segurança.
- **Escala gigantesca:** O BGP gerencia centenas de milhares de rotas globais da Internet.
- **Vetor de caminhos (Path Vector):** Cada anúncio BGP carrega a lista de Sistemas Autônomos pelos quais a rota passou (`AS-PATH`), evitando laços infinitos.

**Resumo prático:** Use rotas estáticas em redes simples, **OSPF** para automatizar sua rede interna e **BGP** para conectar redes independentes na Internet.

</section>
