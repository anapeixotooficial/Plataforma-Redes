---
layout: layouts/module.njk
order: 23
moduleId: m23
title: "M23 — Criptografia, TLS e Certificados Digitais"
subtitle: "Chaves Simétricas, Assimétricas, Hash, TLS 1.3 e Cadeado do Navegador"
summary: "Descubra como a criptografia, as funções hash, o TLS 1.3 (RFC 8446) e os certificados digitais protegem sua navegação na Internet."
description: "Módulo 23 — Criptografia, TLS e Certificados Digitais. Entenda criptografia simétrica, assimétrica, hash, TLS 1.3 e Autoridades Certificadoras de forma acessível."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Criptografia Simétrica e Assimétrica"
    href: "#section-1"
  - label: "Funções Hash"
    href: "#section-2"
  - label: "Como o TLS 1.3 Protege a Web"
    href: "#section-3"
  - label: "Certificados e Cadeado"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Criptografia Simétrica e Assimétrica

**Criptografia** é a técnica de embaralhar dados para que apenas quem possui a chave certa consiga lê-los. Na Internet, usamos dois tipos principais em conjunto:

### Criptografia Simétrica (Uma Única Chave)

- Usa a **mesma chave secreta** para trancar (cifrar) e destrancar (decifrar) a mensagem.
- **Vantagem:** É muito rápida e ideal para grandes volumes de dados (vídeos, arquivos e páginas web).
- **Desafio:** Como combinar a chave secreta à distância sem que alguém na rede a intercepte?
- **Analogia:** É como um cadeado comum em que você e seu amigo têm cópias idênticas da mesma chave.
- **Exemplo comum:** AES (Advanced Encryption Standard) e ChaCha20.

### Criptografia Assimétrica (Par de Chaves)

- Usa **duas chaves ligadas matematicamente**: uma **chave pública** (que qualquer pessoa pode ver) e uma **chave privada** (que nunca sai do cofre do dono).
- O que é trancado com a chave pública só pode ser aberto com a chave privada correspondente.
- A chave privada também serve para criar **assinaturas digitais**, que qualquer pessoa pode conferir usando a chave pública.
- **Analogia:** É como uma caixa de correio com fenda. Qualquer um pode colocar uma carta lá dentro (chave pública), mas só o dono tem a chave para abrir a caixa e ler (chave privada).
- **Vantagem:** Permite iniciar conexões seguras com desconhecidos e provar identidade. Como é mais lenta, ela é usada no início da conversa para combinar uma chave simétrica temporária.

</section>

<section id="section-2">

## 2. Funções Hash: A Impressão Digital dos Dados

Uma **função hash** transforma qualquer texto ou arquivo (de uma palavra até um filme inteiro) em um código curto de tamanho fixo, chamado **resumo criptográfico** ou *digest*.

### Três Regras de um Bom Hash Criptográfico

1. **Mão única:** Não dá para voltar do hash para o arquivo original.
2. **Efeito avalanche:** Mudar uma única letra no texto gera um hash completamente diferente.
3. **Resistência a colisões:** É praticamente impossível encontrar dois arquivos diferentes que gerem o mesmo hash.

### Para que Serve o Hash no Dia a Dia?

- **Conferir integridade de downloads:** Você baixa um programa e compara o hash SHA-256 do arquivo com o código publicado no site oficial. Se baterem, o arquivo não foi alterado.
- **Guardar senhas com segurança:** Sites sérios não guardam sua senha em texto puro. Eles guardam um hash seguro dela (com um valor aleatório chamado *salt*).
- **Assinaturas digitais:** Em vez de assinar um arquivo gigante inteiro, o sistema assina o hash dele, economizando tempo.

*Nota:* Algoritmos antigos como MD5 e SHA-1 não são mais seguros contra ataques modernos. Hoje usamos famílias como **SHA-256** e **SHA-3**.

</section>

<section id="section-3">

## 3. Como o TLS 1.3 (RFC 8446) Protege a Navegação

Quando você vê **HTTPS** no endereço de um site, significa que o HTTP está viajando dentro de um túnel protegido pelo protocolo **TLS** (*Transport Layer Security*). A versão mais moderna e recomendada é o **TLS 1.3**, definido pela **RFC 8446**.

### O que o TLS 1.3 Faz em Milissegundos (Handshake)

Antes de enviar sua senha ou mensagem, o navegador e o servidor fazem um "aperto de mão" (*handshake*) rápido em apenas **1 viagem de ida e volta (1-RTT)**:

1. **ClientHello:** O navegador diz quais algoritmos modernos suporta e envia sua parte do acordo de chave temporária (Diffie-Hellman efêmero).
2. **ServerHello + Certificado + Assinatura:** O servidor responde com sua parte da chave, envia seu **certificado digital** e assina o combinado para provar que é mesmo quem diz ser.
3. **Validação e Chave Simétrica:** O navegador confere o certificado e calcula a mesma **chave simétrica temporária** que o servidor.
4. **Tráfego Criptografado:** A partir daí, todas as páginas, senhas e formulários viajam cifrados e verificados com integridade.

<div class="diagram-container">
  <h3>Aperto de Mão (Handshake) Simplificado do TLS 1.3</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m23-title svg-m23-desc">
    <title id="svg-m23-title">Fluxo simplificado do handshake TLS 1.3 entre navegador e servidor</title>
    <desc id="svg-m23-desc">Diagrama de sequência com Navegador à esquerda e Servidor HTTPS à direita. Passo 1: Navegador envia ClientHello e dados de chave. Passo 2: Servidor responde com ServerHello, Certificado Digital e assinatura. Passo 3: Ambos calculam a mesma chave simétrica temporária e iniciam a troca de dados HTTPS criptografados.</desc>
    <defs>
      <marker id="arrow-m23" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 9 3, 0 6" fill="#1a1a1a"/>
      </marker>
    </defs>

    <rect x="30" y="20" width="160" height="50" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="110" y="42" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Navegador</text>
    <text x="110" y="60" text-anchor="middle" fill="#ffffff" font-size="11">(Cliente)</text>

    <rect x="610" y="20" width="160" height="50" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="690" y="42" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Servidor Web</text>
    <text x="690" y="60" text-anchor="middle" fill="#ffffff" font-size="11">(HTTPS / TLS 1.3)</text>

    <line x1="110" y1="70" x2="110" y2="245" stroke="#003366" stroke-width="3" stroke-dasharray="6,4"/>
    <line x1="690" y1="70" x2="690" y2="245" stroke="#003366" stroke-width="3" stroke-dasharray="6,4"/>

    <line x1="120" y1="108" x2="678" y2="108" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m23)"/>
    <rect x="215" y="84" width="370" height="22" fill="#e6f0fa" stroke="#0066cc" stroke-width="1" rx="4"/>
    <text x="400" y="99" text-anchor="middle" fill="#1a1a1a" font-size="12" font-weight="bold">1. ClientHello + parte da chave temporária</text>

    <line x1="680" y1="162" x2="122" y2="162" stroke="#1a1a1a" stroke-width="2.5" marker-end="url(#arrow-m23)"/>
    <rect x="175" y="136" width="450" height="22" fill="#fff4cc" stroke="#1a1a1a" stroke-width="1" rx="4"/>
    <text x="400" y="151" text-anchor="middle" fill="#1a1a1a" font-size="12" font-weight="bold">2. ServerHello + Certificado Digital + Assinatura</text>

    <rect x="195" y="185" width="410" height="44" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="6"/>
    <text x="400" y="204" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="13">3. Túnel Criptografado Ativo (Chave Simétrica)</text>
    <text x="400" y="221" text-anchor="middle" fill="#ffffff" font-size="11">Dados HTTP viajam protegidos com sigilo e integridade</text>

    <text x="400" y="266" text-anchor="middle" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Sigilo futuro (PFS):</tspan> No TLS 1.3, cada sessão usa chaves temporárias descartadas ao encerrar a conexão.</text>
  </svg>
</div>

### Por que o TLS 1.3 é Mais Seguro que Versões Antigas?

- **Remove algoritmos fracos** que existiam no TLS 1.0, 1.1 e em partes do TLS 1.2.
- **Exige Sigilo Futuro (Forward Secrecy):** Mesmo que a chave privada do servidor vaze no futuro, ninguém consegue decifrar conversas antigas gravadas antes.
- **Criptografa o próprio certificado** durante a troca inicial, aumentando a privacidade.

</section>

<section id="section-4">

## 4. Autoridades Certificadoras e o Cadeado do Navegador

Como o seu navegador sabe que o certificado de `banco.exemplo.br` é verdadeiro e não foi criado por um golpista?

### O Papel da Autoridade Certificadora (CA)

Uma **Autoridade Certificadora (CA)** funciona como um **cartório digital**. Antes de emitir um certificado para um site, a CA verifica se quem pediu o certificado realmente controla aquele domínio. Depois, a CA assina o certificado com sua própria chave privada.

Seu sistema operacional e seu navegador já vêm com uma lista confiável de **CAs raiz** (*root CAs*). Quando você abre um site HTTPS, o navegador confere:

1. Se o certificado foi assinado por uma CA confiável.
2. Se o nome do site no certificado bate exatamente com o endereço digitado.
3. Se o certificado está dentro do prazo de validade e não foi revogado.

### O que o Cadeado (ou Ícone de HTTPS) Significa — e o que NÃO Significa

- **O que ele garante:** A conexão entre o seu navegador e aquele servidor está **criptografada** e o servidor provou controlar o domínio exibido na barra de endereço.
- **O que ele NÃO garante:** Ele **não garante que o site é honesto**. Um golpista pode criar um site falso chamado `banc0-seguro-promocao.com` com certificado HTTPS válido e cadeado ativo.

Por isso, sempre confira o **nome exato do domínio** na barra de endereços, além da presença do HTTPS.

</section>
