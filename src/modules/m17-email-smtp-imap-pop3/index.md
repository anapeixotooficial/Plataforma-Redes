---
layout: layouts/module.njk
order: 17
moduleId: m17
title: "M17 — E-mail na Rede: SMTP, IMAP e POP3"
subtitle: "Como Mensagens Saem, Chegam e São Protegidas Contra Spam"
summary: "Entenda o fluxo do e-mail com SMTP, compare IMAP e POP3 e veja como SPF, DKIM e DMARC evitam fraudes."
description: "Módulo 17 — E-mail na Rede: SMTP, IMAP e POP3. Aprenda o caminho do correio eletrônico, a leitura em múltiplos aparelhos e a proteção contra falsificação."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Como o E-mail Sai (SMTP)"
    href: "#section-1"
  - label: "IMAP vs POP3"
    href: "#section-2"
  - label: "Fluxo Completo na Rede"
    href: "#section-3"
  - label: "SPF, DKIM e DMARC"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Como o E-mail Sai do Remetente (SMTP)

O e-mail funciona como o correio tradicional, mas em formato digital. Você escreve uma carta, coloca o endereço de destino e entrega na agência. Na Internet, o protocolo que faz o papel do carteiro de envio é o **SMTP (Simple Mail Transfer Protocol)**, definido na **RFC 5321**.

### Passo a Passo do Envio

Quando você clica em "Enviar" no celular ou no computador, acontece uma sequência rápida:

1. **Cliente de E-mail (MUA):** seu aplicativo (como Thunderbird, Outlook ou webmail) entrega a mensagem ao servidor de envio do seu provedor.
2. **Servidor SMTP de Saída (MSA/MTA):** o servidor consulta o **DNS** procurando o registro **MX (Mail Exchange)** do domínio do destinatário.
3. **Entrega entre Servidores:** o servidor do remetente abre uma conexão SMTP com o servidor do destinatário e transfere a mensagem.
4. **Armazenamento na Caixa Postal:** o servidor de destino guarda o e-mail na caixa de entrada do usuário final.

### Portas Mais Usadas no SMTP

- **Porta 587 (Submissão com STARTTLS):** padrão atual para aplicativos enviarem e-mails autenticados e criptografados.
- **Porta 465 (SMTPS):** envio com criptografia TLS desde o início da conexão.
- **Porta 25:** usada principalmente na comunicação direta entre servidores de e-mail na Internet.

**Analogia:** o SMTP é a agência e o caminhão dos Correios. Ele leva a carta até a agência da cidade do destinatário, mas não é ele quem abre a caixa de correio dentro da sua casa.

</section>

<section id="section-2">

## 2. Como Você Lê o E-mail: IMAP vs POP3

Depois que o e-mail chega ao servidor de destino, você precisa de outro protocolo para ler a mensagem. Os dois principais protocolos de leitura são o **IMAP** e o **POP3**.

### IMAP (Internet Message Access Protocol — RFC 9051)

O **IMAP** mantém todas as mensagens guardadas no servidor e apenas sincroniza uma cópia com os seus aparelhos.

- **Sincronização total:** se você lê, apaga ou move um e-mail no celular, a mudança aparece igual no computador.
- **Pastas organizadas:** suas pastas ("Trabalho", "Boletos", "Lidos") ficam salvas no servidor.
- **Porta segura padrão:** **993** (IMAPS, com criptografia TLS).

### POP3 (Post Office Protocol v3 — RFC 1939)

O **POP3** foi criado em uma época de Internet discada e pouco espaço no servidor. Ele baixa as mensagens para o aparelho local e, por padrão, pode apagá-las do servidor.

- **Uso offline simples:** depois de baixado, o e-mail fica salvo no disco daquele computador.
- **Sem sincronização entre aparelhos:** o que você lê no notebook não aparece como "lido" no celular.
- **Porta segura padrão:** **995** (POP3S, com criptografia TLS).

### Comparação Direta

- **Escolha IMAP** se você acessa o e-mail no celular, no computador e no navegador ao mesmo tempo.
- **Escolha POP3** apenas em cenários específicos onde um único computador deve baixar e arquivar tudo localmente.

**Analogia:** o IMAP é como ler um caderno compartilhado na nuvem; o POP3 é como tirar as cartas da caixa postal e levar todas para a gaveta de casa.

</section>

<section id="section-3">

## 3. Fluxo Completo de uma Mensagem na Rede

Veja como o SMTP envia a mensagem entre servidores e como o IMAP ou POP3 entregam o conteúdo para o leitor final:

<div class="diagram-container">
  <h3>Caminho de um E-mail: do Envio (SMTP) à Leitura (IMAP/POP3)</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m17-title svg-m17-desc">
    <title id="svg-m17-title">Fluxo completo de envio e leitura de e-mail com SMTP, DNS MX, IMAP e POP3</title>
    <desc id="svg-m17-desc">Diagrama em quatro blocos da esquerda para a direita: Remetente envia via SMTP porta 587 para o Servidor SMTP de origem; este consulta o DNS MX no topo e transfere via SMTP porta 25 para o Servidor de E-mail de destino; por fim, o Destinatário lê a mensagem usando IMAP porta 993 ou POP3 porta 995.</desc>
    <defs>
      <marker id="arrow-m17" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <rect x="20" y="105" width="135" height="90" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="87" y="142" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Remetente</text>
    <text x="87" y="162" text-anchor="middle" fill="#ffffff" font-size="11">App / Webmail</text>
    <text x="87" y="180" text-anchor="middle" fill="#ffffff" font-size="11">(MUA)</text>

    <path d="M 155 150 L 218 150" stroke="#0066cc" stroke-width="3" fill="none" marker-end="url(#arrow-m17)"/>
    <text x="186" y="135" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">SMTP</text>
    <text x="186" y="170" text-anchor="middle" fill="#1a1a1a" font-size="10">Porta 587</text>

    <rect x="220" y="105" width="150" height="90" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="295" y="142" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Servidor Origem</text>
    <text x="295" y="162" text-anchor="middle" fill="#ffffff" font-size="11">SMTP (MTA)</text>
    <text x="295" y="180" text-anchor="middle" fill="#ffffff" font-size="11">Envia e assina DKIM</text>

    <rect x="330" y="18" width="145" height="52" fill="#ffcc00" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="402" y="40" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">DNS (Registro MX)</text>
    <text x="402" y="58" text-anchor="middle" fill="#1a1a1a" font-size="11">Qual servidor recebe?</text>

    <path d="M 315 105 L 365 72" stroke="#1a1a1a" stroke-width="2" stroke-dasharray="5,3" fill="none" marker-end="url(#arrow-m17)"/>

    <path d="M 370 150 L 448 150" stroke="#0066cc" stroke-width="3" fill="none" marker-end="url(#arrow-m17)"/>
    <text x="409" y="135" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">SMTP</text>
    <text x="409" y="170" text-anchor="middle" fill="#1a1a1a" font-size="10">Porta 25</text>

    <rect x="450" y="105" width="150" height="90" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="525" y="140" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Servidor Destino</text>
    <text x="525" y="160" text-anchor="middle" fill="#ffffff" font-size="11">Checa SPF/DKIM</text>
    <text x="525" y="178" text-anchor="middle" fill="#ffffff" font-size="11">Guarda na Caixa</text>

    <path d="M 600 150 L 663 150" stroke="#006644" stroke-width="3" fill="none" marker-end="url(#arrow-m17)"/>
    <text x="631" y="132" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">IMAP 993</text>
    <text x="631" y="170" text-anchor="middle" fill="#1a1a1a" font-size="10">ou POP3 995</text>

    <rect x="665" y="105" width="115" height="90" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="722" y="142" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Destinatário</text>
    <text x="722" y="162" text-anchor="middle" fill="#ffffff" font-size="11">Celular / PC</text>
    <text x="722" y="180" text-anchor="middle" fill="#ffffff" font-size="11">Leitura</text>

    <text x="20" y="245" font-size="12" fill="#1a1a1a"><tspan font-weight="bold">Resumo:</tspan> SMTP envia mensagens entre cliente e servidores; IMAP ou POP3 apenas buscam a mensagem para leitura.</text>
  </svg>
</div>

### Por que o E-mail Não É Instantâneo em Todos os Casos?

Se o servidor de destino estiver temporariamente fora do ar, o servidor SMTP de origem não descarta a mensagem na hora. Ele coloca o e-mail em uma **fila de reenvio** e tenta novamente por horas até conseguir entregar ou devolver um aviso de erro (bounce).

</section>

<section id="section-4">

## 4. Proteção Contra Spam e Falsificação: SPF, DKIM e DMARC

Originalmente, o protocolo SMTP não verificava se o remetente era mesmo quem dizia ser. Isso permitia golpes de falsificação de remetente (**spoofing**) e **phishing**. Para resolver esse problema, a Internet adotou três mecanismos baseados em registros de **DNS**:

### 1. SPF (Sender Policy Framework — RFC 7208)

O **SPF** é uma lista publicada no DNS do domínio que diz: *"Apenas estes endereços IP têm permissão para enviar e-mails em meu nome"*.

- Se um servidor desconhecido tentar enviar um e-mail fingindo ser do seu banco, o servidor de destino consulta o registro SPF e percebe que aquele IP não está autorizado.

### 2. DKIM (DomainKeys Identified Mail — RFC 6376)

O **DKIM** funciona como um **selo de cera criptográfico** na carta.

- O servidor de saída assina a mensagem usando uma **chave privada**.
- O servidor de destino confere a assinatura usando a **chave pública** publicada no DNS do remetente.
- Se alguém alterar o texto do e-mail no meio do caminho, a assinatura quebra e a fraude é detectada.

### 3. DMARC (Domain-based Message Authentication — RFC 7489)

O **DMARC** é a regra que diz ao servidor de destino **o que fazer** quando o SPF ou o DKIM falham:

- `p=none`: apenas monitora e envia relatórios ao dono do domínio.
- `p=quarantine`: manda o e-mail suspeito direto para a pasta de Spam.
- `p=reject`: bloqueia o e-mail antes mesmo de chegar à caixa do usuário.

**Resumo prático:** SPF verifica **de qual servidor** a carta saiu, DKIM verifica **se a carta não foi adulterada** e DMARC decide **se a carta entra, vai para o spam ou é barrada**.

</section>
