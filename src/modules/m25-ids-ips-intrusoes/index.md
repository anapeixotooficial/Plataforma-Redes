---
layout: layouts/module.njk
order: 25
moduleId: m25
title: "M25 — Detecção e Prevenção de Intrusões (IDS e IPS)"
subtitle: "Monitoramento Passivo, Bloqueio Inline, Assinaturas, Anomalias e Alertas"
summary: "Aprenda a diferença entre IDS passivo e IPS ativo, como funcionam assinaturas e anomalias, e como lidar com falsos positivos."
description: "Módulo 25 — Detecção e Prevenção de Intrusões (IDS e IPS). Entenda monitoramento passivo vs bloqueio inline, detecção por assinaturas e anomalias, e gestão de alertas."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "IDS vs. IPS"
    href: "#section-1"
  - label: "Assinaturas vs. Anomalias"
    href: "#section-2"
  - label: "Falsos Positivos e Negativos"
    href: "#section-3"
  - label: "Alertas e Resposta"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. IDS Passivo vs. IPS Ativo (Inline)

Um firewall olha regras de acesso (quem pode entrar por qual porta). Já um **IDS** ou **IPS** vai além: ele inspeciona o comportamento e o conteúdo dos pacotes para identificar sinais de ataque.

### IDS (Intrusion Detection System — Sistema de Detecção de Intrusões)

- Fica posicionado **fora do caminho principal** (em modo **passivo**), recebendo uma cópia do tráfego da rede (por exemplo, via porta espelhada / *SPAN* ou *TAP*).
- **O que faz:** Observa, identifica atividades suspeitas e **envia alertas** para a equipe de segurança.
- **O que NÃO faz:** Por ser passivo, ele não bloqueia o pacote suspeito na hora.
- **Analogia:** É como uma **câmera de segurança com alarme**. Ela filma a invasão e avisa a central, mas não tranca a porta sozinha.

### IPS (Intrusion Prevention System — Sistema de Prevenção de Intrusões)

- Fica posicionado **no meio do caminho** do tráfego (em modo **inline / ativo**). Todo pacote precisa passar por ele para chegar ao destino.
- **O que faz:** Analisa o tráfego em tempo real e pode **bloquear, descartar ou encerrar** conexões maliciosas automaticamente, além de gerar alertas.
- **Analogia:** É como um **segurança na catraca**. Se detectar algo proibido, ele barra a entrada imediatamente.

<div class="diagram-container">
  <h3>Comparação de Posicionamento: IDS (Passivo) vs. IPS (Inline)</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m25-title svg-m25-desc">
    <title id="svg-m25-title">Comparação entre posicionamento passivo do IDS e inline do IPS</title>
    <desc id="svg-m25-desc">Diagrama dividido em duas faixas horizontais. Na parte superior, o IDS recebe uma cópia do tráfego entre Roteador e Rede Interna e envia alertas ao Analista sem interromper o fluxo. Na parte inferior, o IPS fica inline entre Roteador e Rede Interna, podendo bloquear pacotes maliciosos antes que cheguem à rede.</desc>
    <defs>
      <marker id="arrow-m25" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 9 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <!-- Faixa 1: IDS Passivo -->
    <rect x="15" y="14" width="770" height="114" fill="#f7f9fc" stroke="#003366" stroke-width="1.5" rx="8"/>
    <text x="30" y="34" fill="#003366" font-weight="bold" font-size="13">Modo IDS (Passivo — apenas monitora e alerta)</text>

    <rect x="35" y="50" width="130" height="46" fill="#003366" stroke="#1a1a1a" stroke-width="1.5" rx="6"/>
    <text x="100" y="78" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Roteador</text>

    <line x1="165" y1="73" x2="365" y2="73" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m25)"/>
    <text x="265" y="64" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">Fluxo direto</text>

    <rect x="370" y="50" width="145" height="46" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5" rx="6"/>
    <text x="442" y="78" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Rede Interna</text>

    <line x1="250" y1="73" x2="250" y2="106" stroke="#1a1a1a" stroke-width="2" stroke-dasharray="4,3"/>
    <line x1="250" y1="106" x2="555" y2="106" stroke="#1a1a1a" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arrow-m25)"/>
    <text x="395" y="121" text-anchor="middle" fill="#1a1a1a" font-size="11">Cópia do tráfego (SPAN/TAP)</text>

    <rect x="560" y="50" width="205" height="68" fill="#fff4cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="662" y="76" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">IDS (Fora da rota)</text>
    <text x="662" y="96" text-anchor="middle" fill="#1a1a1a" font-size="11">Gera alerta para equipe</text>

    <!-- Faixa 2: IPS Inline -->
    <rect x="15" y="144" width="770" height="114" fill="#f7f9fc" stroke="#003366" stroke-width="1.5" rx="8"/>
    <text x="30" y="164" fill="#003366" font-weight="bold" font-size="13">Modo IPS (Inline / Ativo — inspeciona e bloqueia na hora)</text>

    <rect x="35" y="184" width="130" height="48" fill="#003366" stroke="#1a1a1a" stroke-width="1.5" rx="6"/>
    <text x="100" y="213" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Roteador</text>

    <line x1="165" y1="208" x2="255" y2="208" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m25)"/>

    <rect x="260" y="178" width="215" height="60" fill="#e6f0fa" stroke="#003366" stroke-width="2" rx="6"/>
    <text x="367" y="203" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">IPS (No meio do caminho)</text>
    <text x="367" y="222" text-anchor="middle" fill="#1a1a1a" font-size="11">Bloqueia ataque + gera alerta</text>

    <line x1="475" y1="208" x2="575" y2="208" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m25)"/>
    <text x="525" y="198" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold">Só tráfego limpo</text>

    <rect x="580" y="184" width="185" height="48" fill="#0066cc" stroke="#1a1a1a" stroke-width="1.5" rx="6"/>
    <text x="672" y="213" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Rede Interna</text>
  </svg>
</div>

</section>

<section id="section-2">

## 2. Detecção por Assinaturas vs. Anomalias

Como um IDS ou IPS descobre que um tráfego é malicioso? Existem dois métodos principais:

### Detecção Baseada em Assinaturas

- Compara os pacotes com um **catálogo de padrões de ataques já conhecidos** (chamados de *assinaturas* ou *regras*).
- **Analogia:** É como um segurança com um mural de fotos de procurados. Se alguém igual à foto aparecer, o alarme toca na hora.
- **Ponto forte:** Muito precisa para ataques conhecidos, com poucos alarmes falsos.
- **Limite:** Não reconhece ataques inéditos (**dia zero / zero-day**) até que a assinatura seja atualizada.

### Detecção Baseada em Anomalias

- Aprende primeiro qual é o **comportamento normal** da rede (linha de base ou *baseline*), como horários de pico, protocolos comuns e volume habitual de dados.
- Quando algo foge muito desse padrão — por exemplo, um computador do financeiro enviando gigabytes de dados às 3h da manhã para um servidor desconhecido — o sistema dispara um alerta.
- **Ponto forte:** Pode descobrir ataques novos e comportamentos suspeitos nunca vistos antes.
- **Limite:** Pode gerar mais alarmes falsos quando ocorre uma mudança legítima de rotina (como um backup fora do horário).

Na prática, soluções modernas combinam **assinaturas + anomalias** para equilibrar precisão e cobertura.

</section>

<section id="section-3">

## 3. Falsos Positivos e Falsos Negativos

Nenhum sistema de detecção acerta 100% das vezes. Por isso, quem trabalha com segurança acompanha dois tipos de erro:

- **Falso Positivo:** O sistema dispara um alerta dizendo que houve ataque, mas era apenas **tráfego legítimo**.
  - *Risco no IDS:* Gera excesso de alertas (fadiga de alertas) e faz a equipe perder tempo.
  - *Risco no IPS:* Pode **bloquear um usuário ou sistema legítimo**, prejudicando a disponibilidade.
- **Falso Negativo:** Um **ataque real aconteceu**, mas o sistema **não detectou** e deixou passar em silêncio.
  - *Risco:* O invasor age dentro da rede sem ninguém perceber.

### O Equilíbrio Necessário

Ajustar um IDS/IPS é como regular o alarme de um carro:

- Sensível demais → toca quando passa um gato na rua (**muitos falsos positivos**).
- Pouco sensível → não toca quando alguém quebra o vidro (**falso negativo**).

Por isso, equipes costumam testar novas regras primeiro em modo **IDS (só alerta)** antes de ativar o bloqueio automático no **IPS**.

</section>

<section id="section-4">

## 4. Gestão de Alertas e Resposta a Incidentes

Instalar um IDS ou IPS não adianta se ninguém acompanha os alertas. Em redes organizacionais, os alertas costumam seguir um fluxo organizado:

1. **Coleta centralizada:** Os alertas do IDS/IPS, firewalls e servidores são enviados para um painel central (como um **SIEM** — *Security Information and Event Management*).
2. **Priorização:** Eventos críticos (ex.: tentativa de exploração de servidor de banco de dados) são tratados antes de avisos rotineiros.
3. **Investigação:** Analistas verificam se o alerta é verdadeiro ou falso positivo.
4. **Ajuste fino (Tuning):** Regras ruidosas são ajustadas para reduzir alarmes falsos no futuro.

### Ferramentas Abertas Conhecidas

No mundo real e em laboratórios de estudo, ferramentas de código aberto como **Snort** e **Suricata** são amplamente usadas tanto como IDS quanto como IPS, permitindo aprender como regras e alertas funcionam na prática.

</section>
