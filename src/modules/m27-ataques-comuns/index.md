---
layout: layouts/module.njk
order: 27
moduleId: m27
title: "M27 — Ataques Comuns: Phishing, Engenharia Social e DDoS"
subtitle: "Como Reconhecer Golpes, Malware, Ransomware e Negação de Serviço"
summary: "Aprenda a identificar phishing, engenharia social, malware, ransomware e ataques DoS/DDoS com base na Cartilha CERT.br."
description: "Módulo 27 — Ataques Comuns: Phishing, Engenharia Social e DDoS. Aprenda como golpes digitais funcionam e como se proteger com quiz interativo acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Engenharia Social"
    href: "#section-1"
  - label: "Phishing na Prática"
    href: "#section-2"
  - label: "Malware e Ransomware"
    href: "#section-3"
  - label: "Ataques DoS e DDoS"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. O que é Engenharia Social?

Nem todo ataque na Internet usa códigos complexos. Muitas vezes, o atacante mira no **comportamento humano**. Isso se chama **engenharia social**: técnicas de persuasão para convencer uma pessoa a entregar senhas, dados bancários ou acesso a um sistema.

### Analogia do Crachá Falso

Imagine alguém com uniforme parecido com o de um técnico de Internet batendo à sua porta. Ele diz que precisa entrar rápido para "evitar o bloqueio da sua linha". Sem conferir a identidade, a pessoa abre a porta. Na Internet, o golpe funciona do mesmo jeito, só que por mensagem, e-mail ou ligação.

### Gatilhos Emocionais Mais Usados

Golpistas exploram emoções fortes para fazer você agir sem pensar:

- **Urgência:** "Sua conta será bloqueada em 2 horas!"
- **Medo:** "Detectamos uma compra suspeita no seu cartão."
- **Ganância ou prêmio:** "Você ganhou um celular novo! Clique para resgatar."
- **Autoridade:** Mensagens fingindo ser do banco, da Receita Federal ou do chefe no trabalho.

### Regra de Ouro contra Engenharia Social

Pare e respire antes de clicar. Desconfie de qualquer mensagem que peça pressa. Quando houver dúvida, feche a mensagem e procure o canal oficial da empresa (aplicativo oficial ou número atrás do cartão).

</section>

<section id="section-2">

## 2. Como Reconhecer Phishing

O **phishing** (pronuncia-se *fíchin*, parecido com *fishing*, pescar em inglês) é o tipo mais comum de engenharia social. O atacante joga uma "isca" — um e-mail, SMS (*smishing*) ou ligação (*vishing*) — fingindo ser uma instituição confiável.

O objetivo é levar você a uma **página falsa** muito parecida com a original, onde você digita sua senha ou código de verificação.

### Sinais de Alerta em Mensagens e Links

1. **Endereço de site estranho:** Em vez de `banco.com.br`, o link aponta para `banco-seguro-atualizacao.xyz`.
2. **Remetente genérico:** E-mails "oficiais" vindos de contas gratuitas ou domínios com letras trocadas (como `suporte@banc0.com`).
3. **Pedido de dados sigilosos:** Bancos e órgãos públicos não pedem senha completa nem código de SMS por mensagem.
4. **Erros ou saudações vagas:** Textos impessoais como "Prezado cliente" acompanhados de links encurtados.

### Como Verificar com Segurança

- Passe o mouse sobre o link (ou pressione e segure no celular) para ver o endereço real antes de abrir.
- Digite o endereço do site diretamente no navegador ou use o aplicativo oficial.
- Lembre-se: o cadeado (HTTPS) só indica conexão criptografada. Um site falso também pode ter cadeado! O mais importante é conferir o **nome do domínio**.

</section>

<section id="section-3">

## 3. Malware e Ransomware

**Malware** vem de *malicious software* (programa malicioso). É um termo geral para programas criados para invadir, espionar ou danificar dispositivos.

### Principais Tipos de Malware

- **Vírus e Worms:** Programas que se espalham entre arquivos ou pela rede, causando lentidão ou danos.
- **Trojan (Cavalo de Troia):** Finge ser um programa útil (como um jogo gratuito ou boleto em PDF), mas abre uma porta escondida para o invasor.
- **Spyware:** Observa em silêncio o que você digita ou acessa para roubar senhas.
- **Ransomware:** Um dos mais perigosos. Ele **criptografa (tranca)** todos os seus arquivos e exige pagamento de resgate (*ransom*) para devolver a chave.

### Analogia do Cofre Trancado

O ransomware é como um invasor que entra na sua casa, coloca todos os seus documentos e fotos dentro de um cofre com senha desconhecida e deixa um bilhete cobrando dinheiro para entregar a chave.

### Como se Proteger (Boas Práticas CERT.br)

- **Faça backups regulares:** Guarde cópias dos arquivos importantes em um HD externo desconectado ou na nuvem. Se o ransomware atacar, você recupera tudo sem pagar resgate.
- **Mantenha o sistema atualizado:** Atualizações fecham falhas que malwares usam para entrar.
- **Baixe programas só de fontes oficiais:** Evite versões "piratas" ou anexos inesperados.
- **Use antivírus atualizado:** Sistemas modernos como Windows já incluem proteção nativa que deve ficar sempre ligada.

</section>

<section id="section-4">

## 4. Ataques de Negação de Serviço (DoS e DDoS)

Um ataque de **Negação de Serviço** — em inglês, **DoS** (*Denial of Service*) — não busca necessariamente roubar dados. O objetivo dele é **tirar um site ou serviço do ar**, sobrecarregando o servidor até que usuários legítimos não consigam entrar.

Quando o ataque parte de **milhares de dispositivos ao mesmo tempo**, ele se chama **DDoS** (*Distributed Denial of Service* — Negação de Serviço Distribuída). Esses dispositivos geralmente formam uma **botnet**: computadores, câmeras ou roteadores invadidos e controlados remotamente sem que os donos saibam.

### Analogia da Loja Lotada

Imagine uma pequena padaria com um único atendente. Se uma pessoa faz 50 perguntas sem comprar nada, a fila anda devagar (DoS). Se 500 pessoas entram ao mesmo tempo bloqueando a porta e gritando pedidos falsos, nenhum cliente real consegue comprar pão (DDoS).

### Fluxo Visual de um Ataque DDoS

<div class="diagram-container">
  <h3>Comparação: Acesso Normal vs. Ataque DDoS via Botnet</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m27-title svg-m27-desc">
    <title id="svg-m27-title">Diagrama de um ataque DDoS com botnet sobrecarregando um servidor</title>
    <desc id="svg-m27-desc">À esquerda, um Atacante comanda uma Botnet composta por três dispositivos infectados (Bot 1, Bot 2 e Bot 3). Todos os bots enviam grande volume de requisições simultâneas ao Servidor Alvo à direita, deixando-o sobrecarregado. Na parte inferior, um Usuário Legítimo tenta acessar o mesmo servidor e recebe erro de serviço indisponível.</desc>
    <defs>
      <marker id="arrow-m27-dark" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
      <marker id="arrow-m27-blue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#003366"/>
      </marker>
    </defs>

    <!-- Atacante -->
    <rect x="20" y="75" width="130" height="70" rx="6" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="85" y="105" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Atacante</text>
    <text x="85" y="125" text-anchor="middle" fill="#ffffff" font-size="11">Comando central</text>

    <!-- Setas Atacante -> Bots -->
    <path d="M 150 95 L 235 45" stroke="#1a1a1a" stroke-width="2" fill="none" marker-end="url(#arrow-m27-dark)"/>
    <path d="M 150 110 L 235 110" stroke="#1a1a1a" stroke-width="2" fill="none" marker-end="url(#arrow-m27-dark)"/>
    <path d="M 150 125 L 235 175" stroke="#1a1a1a" stroke-width="2" fill="none" marker-end="url(#arrow-m27-dark)"/>

    <!-- Botnet -->
    <rect x="240" y="20" width="160" height="45" rx="6" fill="#e6f0fa" stroke="#003366" stroke-width="2"/>
    <text x="320" y="47" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">Bot 1 (PC infectado)</text>

    <rect x="240" y="88" width="160" height="45" rx="6" fill="#e6f0fa" stroke="#003366" stroke-width="2"/>
    <text x="320" y="115" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">Bot 2 (Câmera IoT)</text>

    <rect x="240" y="155" width="160" height="45" rx="6" fill="#e6f0fa" stroke="#003366" stroke-width="2"/>
    <text x="320" y="182" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">Bot 3 (Roteador)</text>

    <!-- Setas Bots -> Servidor -->
    <path d="M 400 42 L 575 95" stroke="#1a1a1a" stroke-width="3" fill="none" marker-end="url(#arrow-m27-dark)"/>
    <path d="M 400 110 L 575 110" stroke="#1a1a1a" stroke-width="3" fill="none" marker-end="url(#arrow-m27-dark)"/>
    <path d="M 400 177 L 575 125" stroke="#1a1a1a" stroke-width="3" fill="none" marker-end="url(#arrow-m27-dark)"/>
    <text x="488" y="82" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Milhares de</text>
    <text x="488" y="98" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">requisições falsas</text>

    <!-- Servidor Alvo -->
    <rect x="580" y="65" width="195" height="95" rx="6" fill="#0066cc" stroke="#1a1a1a" stroke-width="2"/>
    <text x="677" y="98" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="15">Servidor Alvo</text>
    <text x="677" y="120" text-anchor="middle" fill="#ffffff" font-size="12">SOBRECARREGADO</text>
    <text x="677" y="140" text-anchor="middle" fill="#ffffff" font-size="11">(Fora do ar / Lento)</text>

    <!-- Usuário Legítimo -->
    <rect x="240" y="218" width="160" height="44" rx="6" fill="#ffffff" stroke="#003366" stroke-width="2"/>
    <text x="320" y="245" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="13">Usuário Legítimo</text>

    <path d="M 400 240 L 677 240 L 677 165" stroke="#003366" stroke-width="2" stroke-dasharray="6,4" fill="none" marker-end="url(#arrow-m27-blue)"/>
    <text x="535" y="232" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">Acesso bloqueado (Erro 503)</text>
  </svg>
</div>

### Como os Serviços se Defendem de DDoS?

Empresas usam **filtros de tráfego**, **limitação de taxa (rate limiting)** e redes de distribuição (CDNs) que absorvem o excesso de acessos antes que cheguem ao servidor principal. E você também ajuda: mantendo seu roteador e aparelhos atualizados, evita que eles virem parte de uma botnet.

</section>
