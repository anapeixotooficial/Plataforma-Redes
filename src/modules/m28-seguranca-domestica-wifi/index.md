---
layout: layouts/module.njk
order: 28
moduleId: m28
title: "M28 — Segurança em Redes Domésticas e Wi-Fi Público"
subtitle: "Protegendo Seu Roteador, Suas Contas (2FA) e Sua Conexão Fora de Casa"
summary: "Aprenda a proteger seu roteador doméstico, configurar rede de convidados, ativar 2FA e navegar com segurança em Wi-Fi público."
description: "Módulo 28 — Segurança em Redes Domésticas e Wi-Fi Público. Guia acessível de proteção para casa e redes públicas com quiz interativo."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Proteger o Roteador"
    href: "#section-1"
  - label: "Rede de Convidados"
    href: "#section-2"
  - label: "Autenticação 2FA"
    href: "#section-3"
  - label: "Wi-Fi Público"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Protegendo o Roteador de Casa

O roteador é a **porta de entrada** da sua rede doméstica. Todos os celulares, notebooks, TVs e câmeras da sua casa passam por ele. Se o roteador ficar desprotegido, qualquer invasor próximo pode entrar na sua rede.

### Analogia da Fechadura de Fábrica

Imagine comprar uma casa nova e nunca trocar a fechadura que veio com a chave padrão da construtora. Deixar a senha padrão do roteador (como `admin` / `admin`) é exatamente igual: listas dessas senhas são públicas na Internet.

### Quatro Passos Essenciais no Roteador

1. **Troque a senha de administração:** Mude o usuário e a senha do painel de configuração do roteador (geralmente acessado por `192.168.0.1` ou `192.168.1.1`).
2. **Use criptografia WPA2 ou WPA3:** Nunca deixe o Wi-Fi aberto (sem senha) nem use o padrão antigo WEP, que pode ser quebrado em minutos.
3. **Crie uma senha forte para o Wi-Fi:** Misture palavras longas, números e símbolos. Evite datas de nascimento ou seu nome.
4. **Atualize o firmware:** O *firmware* é o sistema interno do roteador. Atualizações corrigem falhas de segurança e impedem que o aparelho seja invadido e usado em ataques.

</section>

<section id="section-2">

## 2. Rede de Convidados e Isolamento de Aparelhos

A maioria dos roteadores modernos permite criar uma **Rede de Convidados** (*Guest Network*). Ela funciona como um segundo Wi-Fi separado, saindo do mesmo aparelho.

### Por que Usar Rede de Convidados?

Quando um visitante conecta o celular na sua rede principal, esse aparelho consegue "enxergar" seus computadores, impressoras e arquivos compartilhados. Se o celular do visitante tiver um vírus, o problema pode se espalhar pela sua rede.

A rede de convidados resolve isso usando **isolamento de rede**:
- Visitantes acessam a Internet normalmente.
- Eles **não conseguem acessar** seus computadores, pastas compartilhadas nem o painel do roteador.
- Você também pode colocar aparelhos simples de Internet das Coisas (IoT), como lâmpadas e tomadas inteligentes, em uma rede separada.

### Arquitetura Visual de uma Rede Doméstica Segura

<div class="diagram-container">
  <h3>Separação entre Rede Principal e Rede de Convidados no Roteador</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m28-title svg-m28-desc">
    <title id="svg-m28-title">Diagrama de rede doméstica segura separando rede principal e rede de convidados</title>
    <desc id="svg-m28-desc">À esquerda, a Internet conecta-se ao Roteador Doméstico no centro, configurado com WPA3, firmware atualizado e senha administrativa forte. À direita, o roteador divide o acesso em duas redes isoladas: no topo, a Rede Principal com Notebook e Celular da casa; na parte inferior, a Rede de Convidados isolada com Celular de Visitante e Aparelhos IoT. Uma linha tracejada com rótulo Isolamento bloqueado indica que dispositivos da rede de convidados não acessam a rede principal.</desc>
    <defs>
      <marker id="arrow-m28-dark" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <!-- Internet -->
    <rect x="20" y="95" width="130" height="80" rx="8" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="85" y="130" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="15">Internet</text>
    <text x="85" y="150" text-anchor="middle" fill="#ffffff" font-size="11">Provedor (ISP)</text>

    <!-- Seta Internet <-> Roteador -->
    <path d="M 150 135 L 225 135" stroke="#1a1a1a" stroke-width="3" fill="none" marker-end="url(#arrow-m28-dark)"/>

    <!-- Roteador -->
    <rect x="230" y="70" width="210" height="130" rx="8" fill="#0066cc" stroke="#1a1a1a" stroke-width="2"/>
    <text x="335" y="102" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="15">Roteador Doméstico</text>
    <text x="335" y="126" text-anchor="middle" fill="#ffffff" font-size="12">• WPA2 / WPA3 ativo</text>
    <text x="335" y="146" text-anchor="middle" fill="#ffffff" font-size="12">• Firmware atualizado</text>
    <text x="335" y="166" text-anchor="middle" fill="#ffffff" font-size="12">• Senha admin trocada</text>
    <text x="335" y="186" text-anchor="middle" fill="#ffffff" font-size="11">(Firewall ativado)</text>

    <!-- Setas para as duas redes -->
    <path d="M 440 105 L 525 65" stroke="#1a1a1a" stroke-width="2.5" fill="none" marker-end="url(#arrow-m28-dark)"/>
    <path d="M 440 165 L 525 205" stroke="#1a1a1a" stroke-width="2.5" fill="none" marker-end="url(#arrow-m28-dark)"/>

    <!-- Rede Principal -->
    <rect x="530" y="20" width="250" height="90" rx="8" fill="#e6f0fa" stroke="#003366" stroke-width="2"/>
    <text x="655" y="45" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="14">Rede Principal (Privada)</text>
    <text x="655" y="68" text-anchor="middle" fill="#1a1a1a" font-size="12">Notebooks, Celulares da família,</text>
    <text x="655" y="88" text-anchor="middle" fill="#1a1a1a" font-size="12">Impressora e Backups</text>

    <!-- Barreira de Isolamento -->
    <line x1="530" y1="138" x2="780" y2="138" stroke="#1a1a1a" stroke-width="2" stroke-dasharray="8,5"/>
    <rect x="565" y="124" width="180" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="655" y="142" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">ISOLAMENTO (Sem acesso)</text>

    <!-- Rede de Convidados -->
    <rect x="530" y="166" width="250" height="90" rx="8" fill="#ffffff" stroke="#0066cc" stroke-width="2"/>
    <text x="655" y="191" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="14">Rede de Convidados (Guest)</text>
    <text x="655" y="214" text-anchor="middle" fill="#1a1a1a" font-size="12">Celulares de visitantes e</text>
    <text x="655" y="234" text-anchor="middle" fill="#1a1a1a" font-size="12">Aparelhos IoT (só Internet)</text>
  </svg>
</div>

</section>

<section id="section-3">

## 3. Autenticação em Dois Fatores (2FA)

Mesmo com uma boa senha, vazamentos de dados acontecem. A **Autenticação em Dois Fatores** — conhecida como **2FA** (*Two-Factor Authentication*) ou verificação em duas etapas — adiciona uma segunda camada de proteção às suas contas.

### Analogia da Chave e do Código

Entrar em uma conta só com senha é como abrir uma porta com uma única chave. Com 2FA, além da chave (o que você **sabe**: a senha), você precisa de uma segunda prova (o que você **tem**: um código temporário no seu celular, ou o que você **é**: sua digital).

### Tipos Mais Comuns de 2FA

- **Aplicativo autenticador (Mais recomendado):** Apps gratuitos geram códigos de 6 dígitos que mudam a cada 30 segundos, mesmo sem sinal de celular.
- **Chave física de segurança (FIDO2 / Passkeys):** Um pequeno dispositivo USB/NFC ou a biometria do próprio aparelho. Muito resistente a phishing.
- **Código por SMS:** Melhor do que não usar nada, mas menos seguro que aplicativos autenticadores, pois o número de celular pode ser clonado (*SIM swap*).

### Onde Ativar Primeiro?

Ative 2FA imediatamente em:
1. Sua conta principal de **e-mail** (quem controla seu e-mail pode redefinir todas as outras senhas).
2. Aplicativos de **banco** e pagamentos.
3. **Redes sociais** e aplicativos de mensagens (como o PIN de confirmação em duas etapas).
4. Conta **gov.br** e serviços em nuvem.

</section>

<section id="section-4">

## 4. Cuidados ao Usar Wi-Fi Público

Redes Wi-Fi gratuitas em aeroportos, cafés, praças e shoppings são práticas, mas trazem riscos. Como muitas pessoas desconhecidas compartilham a mesma rede — e ela muitas vezes não tem criptografia —, um atacante conectado ali pode tentar observar o tráfego ou criar uma **rede falsa** (*Evil Twin*) com nome parecido, como `"Cafe_WiFi_Gratis"`.

### Regras de Ouro em Redes Públicas

- **Confirme o nome exato da rede:** Pergunte a um funcionário qual é o SSID oficial antes de conectar.
- **Prefira seus dados móveis (4G/5G) para tarefas sensíveis:** Para acessar banco, fazer compras ou digitar senhas importantes, use a rede do seu celular.
- **Verifique sempre o HTTPS:** Só navegue em sites com `https://` e confira se o endereço está escrito corretamente.
- **Desative a conexão automática:** Configure o celular e o notebook para **não** se conectarem sozinhos a redes abertas.
- **Desligue compartilhamento de arquivos:** No notebook, marque a rede pública como **"Rede Pública"** (e nunca "Rede Privada") para o firewall bloquear acessos externos.
- **Considere uma VPN confiável:** Se precisar trabalhar em redes públicas com frequência, uma VPN (*Virtual Private Network*) cria um túnel criptografado entre seu aparelho e o servidor da VPN.

</section>
