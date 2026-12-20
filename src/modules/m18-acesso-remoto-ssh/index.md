---
layout: layouts/module.njk
order: 18
moduleId: m18
title: "M18 — Acesso Remoto Seguro: SSH e Chaves"
subtitle: "Por que Abandonar o Telnet e Como o SSH Protege Servidores"
summary: "Descubra por que Telnet expõe senhas na rede, como o SSH criptografa o terminal na porta 22 e como usar chaves pública e privada."
description: "Módulo 18 — Acesso Remoto Seguro: SSH e Chaves. Aprenda os riscos do Telnet, o funcionamento do protocolo SSH (RFC 4251) e a autenticação por chaves."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Por que Telnet é Inseguro?"
    href: "#section-1"
  - label: "Como o SSH Funciona"
    href: "#section-2"
  - label: "Fluxo do Túnel SSH"
    href: "#section-3"
  - label: "Senha vs Chaves SSH"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Por que o Telnet é Inseguro?

Administradores de rede precisam controlar servidores e roteadores que ficam em salas fechadas ou em outros países. Para isso, usam o **acesso remoto por linha de comando**.

No começo da Internet, o protocolo mais usado para isso era o **Telnet** (porta **23**). O grande problema do Telnet é que ele envia tudo em **texto puro (cleartext)**, sem nenhuma criptografia.

### O Perigo na Prática

- Se você digita seu usuário e senha em uma sessão Telnet, cada letra viaja aberta pelos cabos e pelo Wi-Fi.
- Qualquer pessoa na mesma rede usando um analisador de pacotes (como Wireshark) consegue ler sua senha inteira e todos os comandos digitados.

**Analogia:** usar Telnet é como gritar a senha do cofre do banco no meio de uma praça lotada. Qualquer pessoa por perto anota e entra no cofre depois.

Por esse motivo, o Telnet foi substituído pelo **SSH** em redes modernas, ficando restrito hoje apenas a testes isolados em laboratório.

</section>

<section id="section-2">

## 2. Como o SSH Protege o Terminal (RFC 4251)

O **SSH (Secure Shell)**, padronizado pela **RFC 4251**, resolve o problema do Telnet criando um **túnel criptografado** entre o seu computador (cliente) e o servidor remoto.

### O que Acontece na Porta 22

Por padrão, o servidor SSH escuta na **porta TCP 22**. Antes de você enviar qualquer senha ou comando, três etapas acontecem:

1. **Verificação da Identidade do Servidor:** o servidor apresenta sua **chave de host** (uma impressão digital única). Na primeira conexão, o cliente pede para você confirmar se confia naquele servidor.
2. **Negociação de Criptografia:** cliente e servidor combinam chaves temporárias de sessão (por exemplo, usando troca de chaves Diffie-Hellman).
3. **Túnel Criptografado Ativo:** tudo o que passa dali em diante — login, comandos, arquivos transferidos via **SFTP/SCP** e respostas do servidor — viaja embaralhado.

### Se Alguém Espionar a Rede?

Mesmo que um invasor capture todos os pacotes na rede Wi-Fi ou no roteador, ele verá apenas dados criptografados ilegíveis. Além disso, o SSH verifica a **integridade** dos pacotes para impedir que alguém altere um comando no meio do caminho.

</section>

<section id="section-3">

## 3. Comparação Visual: Telnet vs Túnel SSH

Veja a diferença entre uma conexão aberta via Telnet e uma sessão protegida por SSH com chaves criptográficas:

<div class="diagram-container">
  <h3>Acesso Remoto: Telnet em Texto Puro vs SSH Criptografado</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m18-title svg-m18-desc">
    <title id="svg-m18-title">Comparação entre conexão Telnet sem criptografia e conexão SSH criptografada na porta 22</title>
    <desc id="svg-m18-desc">Diagrama dividido em duas faixas horizontais. Na faixa superior, Cliente envia usuário e senha em texto puro via Telnet porta 23 para o Servidor, e um espião na rede consegue ler a senha. Na faixa inferior, Cliente usa chave privada via túnel SSH porta 22 criptografado até o Servidor com chave pública, e o espião vê apenas dados ilegíveis.</desc>
    <defs>
      <marker id="arrow-m18" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <polygon points="0 0, 10 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <!-- Faixa 1: Telnet -->
    <rect x="20" y="20" width="140" height="75" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="90" y="52" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Administrador</text>
    <text x="90" y="72" text-anchor="middle" fill="#ffffff" font-size="11">Cliente Telnet</text>

    <path d="M 160 57 L 635 57" stroke="#990000" stroke-width="3" stroke-dasharray="6,4" fill="none" marker-end="url(#arrow-m18)"/>
    <rect x="220" y="26" width="355" height="24" fill="#fff0f0" stroke="#990000" stroke-width="1.5" rx="4"/>
    <text x="397" y="42" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="11">TELNET (Porta 23) — Texto puro: user=admin pass=1234</text>
    <text x="397" y="78" text-anchor="middle" fill="#990000" font-weight="bold" font-size="11">ALERTA: Espião na rede lê a senha facilmente</text>

    <rect x="640" y="20" width="140" height="75" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="710" y="52" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Servidor</text>
    <text x="710" y="72" text-anchor="middle" fill="#ffffff" font-size="11">Porta 23 (Inseguro)</text>

    <!-- Faixa 2: SSH -->
    <rect x="20" y="135" width="140" height="85" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="90" y="165" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Administrador</text>
    <text x="90" y="185" text-anchor="middle" fill="#ffffff" font-size="11">Cliente SSH</text>
    <text x="90" y="203" text-anchor="middle" fill="#ffffff" font-size="10">Guarda Chave Privada</text>

    <rect x="180" y="150" width="440" height="54" fill="#e6f2ff" stroke="#0066cc" stroke-width="3" rx="22"/>
    <path d="M 160 177 L 635 177" stroke="#006644" stroke-width="3" fill="none" marker-end="url(#arrow-m18)"/>
    <text x="400" y="170" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="12">TÚNEL SSH CRIPTOGRAFADO (Porta 22)</text>
    <text x="400" y="194" text-anchor="middle" fill="#1a1a1a" font-size="11">Dados embaralhados: 9fA#82!kQ... (Espião não lê nada)</text>

    <rect x="640" y="135" width="140" height="85" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="710" y="165" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">Servidor</text>
    <text x="710" y="185" text-anchor="middle" fill="#ffffff" font-size="11">Porta 22 (Seguro)</text>
    <text x="710" y="203" text-anchor="middle" fill="#ffffff" font-size="10">Tem Chave Pública</text>

    <text x="20" y="255" font-size="12" fill="#1a1a1a"><tspan font-weight="bold">Regra de ouro:</tspan> Desative o Telnet e use SSH com autenticação por par de chaves sempre que possível.</text>
  </svg>
</div>

</section>

<section id="section-4">

## 4. Autenticação: Senha vs Par de Chaves Pública e Privada

No SSH, você pode provar quem é de duas formas principais: digitando uma **senha** ou usando um **par de chaves criptográficas**.

### Autenticação por Senha

- É fácil de começar, mas sofre com ataques de **força bruta** (robôs na Internet tentando milhares de senhas comuns na porta 22 o dia inteiro).
- Se a senha for curta ou reutilizada, o servidor pode ser invadido.

### Autenticação por Par de Chaves (Mais Segura)

Você gera duas chaves matematicamente ligadas (geralmente com o algoritmo **Ed25519** ou **RSA**):

1. **Chave Pública (`id_ed25519.pub`):** pode ser copiada para o servidor, dentro do arquivo `~/.ssh/authorized_keys`. Funciona como um **cadeado aberto**.
2. **Chave Privada (`id_ed25519`):** fica guardada apenas no seu computador, de preferência protegida por uma frase-senha (*passphrase*). Funciona como a **chave física** que abre aquele cadeado.

### Como o Login com Chaves Funciona?

1. O servidor envia um desafio matemático trancado com a sua **chave pública**.
2. Apenas o computador que possui a **chave privada** correspondente consegue resolver o desafio e assinar a resposta.
3. A sua chave privada **nunca viaja pela rede**.

**Boa prática:** depois de configurar o login por chaves e testar que funciona, administradores costumam desativar o login por senha no servidor SSH (`PasswordAuthentication no`). Isso bloqueia quase todos os ataques automatizados de senha.

</section>
