---
layout: layouts/module.njk
order: 22
moduleId: m22
title: "M22 — Fundamentos de Segurança: Tríade CIA e Ameaças"
subtitle: "Confidencialidade, Integridade, Disponibilidade, Acesso e Risco"
summary: "Entenda a tríade CIA, a diferença entre autenticação e autorização, e como vulnerabilidade, ameaça e risco se relacionam."
description: "Módulo 22 — Fundamentos de Segurança: Tríade CIA e Ameaças. Aprenda os pilares da segurança da informação com linguagem simples, diagrama acessível e quiz interativo."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Tríade CIA"
    href: "#section-1"
  - label: "Autenticação e Autorização"
    href: "#section-2"
  - label: "Vulnerabilidade, Ameaça e Risco"
    href: "#section-3"
  - label: "Ameaças Comuns em Redes"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. A Tríade CIA: Os Três Pilares da Segurança

Na segurança de redes e da informação, quase toda regra de proteção existe para cuidar de três objetivos básicos. Juntos, eles formam a **Tríade CIA** (do inglês *Confidentiality, Integrity, Availability*):

- **Confidencialidade (C):** Garantir que apenas pessoas ou sistemas autorizados consigam ler a informação.
  - **Analogia:** É como enviar uma carta em um envelope lacrado. Só o destinatário pode abrir e ler.
  - **Exemplo em rede:** Usar senhas fortes e criptografia para que ninguém espie seus dados no Wi-Fi.
- **Integridade (I):** Garantir que a informação não foi alterada, apagada ou corrompida sem permissão, nem no caminho nem no servidor.
  - **Analogia:** É como um lacre de segurança em um frasco de remédio. Se o lacre estiver rompido, você sabe que alguém mexeu no conteúdo.
  - **Exemplo em rede:** Conferir que o valor de uma transferência bancária não foi modificado durante o envio.
- **Disponibilidade (A):** Garantir que sistemas, sites e dados estejam funcionando e acessíveis quando as pessoas autorizadas precisarem.
  - **Analogia:** É como a luz elétrica em casa. De nada adianta a conta estar segura se a energia cair toda vez que você precisar acender a lâmpada.
  - **Exemplo em rede:** Manter backups atualizados e servidores protegidos contra sobrecarga.

<div class="diagram-container">
  <h3>Os Três Pilares da Tríade CIA</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m22-title svg-m22-desc">
    <title id="svg-m22-title">Diagrama da Tríade CIA da Segurança da Informação</title>
    <desc id="svg-m22-desc">Diagrama com um bloco central chamado Dados e Serviços Seguros conectado a três pilares: Confidencialidade à esquerda (somente autorizados leem), Integridade no topo (dados sem alteração indevida) e Disponibilidade à direita (acesso garantido quando necessário).</desc>
    <rect x="290" y="165" width="220" height="70" fill="#003366" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="400" y="196" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">Dados e Serviços</text>
    <text x="400" y="216" text-anchor="middle" fill="#ffffff" font-size="12">Seguros na Rede</text>

    <rect x="280" y="18" width="240" height="82" fill="#e6f0fa" stroke="#003366" stroke-width="2" rx="8"/>
    <text x="400" y="45" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="14">I — Integridade</text>
    <text x="400" y="66" text-anchor="middle" fill="#1a1a1a" font-size="12">Dados corretos e intactos</text>
    <text x="400" y="84" text-anchor="middle" fill="#1a1a1a" font-size="11">(Ex.: hash, assinatura digital)</text>

    <rect x="25" y="140" width="220" height="95" fill="#0066cc" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="135" y="168" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">C — Confidencialidade</text>
    <text x="135" y="190" text-anchor="middle" fill="#ffffff" font-size="12">Só autorizados podem ler</text>
    <text x="135" y="210" text-anchor="middle" fill="#ffffff" font-size="11">(Ex.: criptografia, controle de acesso)</text>

    <rect x="555" y="140" width="220" height="95" fill="#fff4cc" stroke="#1a1a1a" stroke-width="2" rx="8"/>
    <text x="665" y="168" text-anchor="middle" fill="#1a1a1a" font-weight="bold" font-size="14">A — Disponibilidade</text>
    <text x="665" y="190" text-anchor="middle" fill="#1a1a1a" font-size="12">Serviço pronto quando precisa</text>
    <text x="665" y="210" text-anchor="middle" fill="#1a1a1a" font-size="11">(Ex.: backups, redundância)</text>

    <line x1="400" y1="100" x2="400" y2="165" stroke="#1a1a1a" stroke-width="2.5"/>
    <line x1="245" y1="195" x2="290" y2="195" stroke="#1a1a1a" stroke-width="2.5"/>
    <line x1="510" y1="195" x2="555" y2="195" stroke="#1a1a1a" stroke-width="2.5"/>

    <text x="400" y="264" text-anchor="middle" fill="#1a1a1a" font-size="12"><tspan font-weight="bold">Equilíbrio:</tspan> Uma rede segura protege os três pilares ao mesmo tempo, sem sacrificar um pelo outro.</text>
  </svg>
</div>

</section>

<section id="section-2">

## 2. Autenticação e Autorização

Muitas pessoas confundem essas duas palavras, mas elas representam etapas diferentes de controle de acesso:

### Autenticação: "Quem é você?"

A **autenticação** confirma a identidade de uma pessoa ou dispositivo. Ela costuma usar um ou mais fatores:

- **Algo que você sabe:** senha ou PIN.
- **Algo que você tem:** celular com código temporário ou chave física de segurança.
- **Algo que você é:** impressão digital ou reconhecimento facial.

Quando você combina dois ou mais desses fatores, usa **autenticação multifator (MFA)**, que reduz muito a chance de invasão mesmo se uma senha vazar.

### Autorização: "O que você pode fazer?"

A **autorização** acontece depois da autenticação. Ela define quais arquivos, páginas ou comandos a pessoa tem permissão para acessar.

### Analogia do Crachá no Prédio

Imagine entrar em uma empresa:

1. **Autenticação:** Na portaria, você mostra seu documento com foto para provar quem você é.
2. **Autorização:** Seu crachá libera a entrada no seu andar de trabalho, mas não abre a sala do cofre nem a sala dos servidores.

Na computação, seguimos o **princípio do menor privilégio**: cada usuário recebe apenas as permissões mínimas necessárias para realizar sua tarefa.

</section>

<section id="section-3">

## 3. Vulnerabilidade, Ameaça e Risco

Esses três termos aparecem o tempo todo em relatórios de segurança. Entender a diferença entre eles ajuda a priorizar o que proteger primeiro:

- **Vulnerabilidade:** É uma fraqueza ou brecha em um sistema, programa ou rotina humana.
  - *Exemplo:* Um roteador doméstico com a senha padrão de fábrica (`admin/admin`) ou um sistema sem atualização de segurança.
- **Ameaça:** É qualquer agente ou evento capaz de explorar uma vulnerabilidade para causar dano.
  - *Exemplo:* Um invasor na Internet, um programa malicioso (malware) ou até uma queda de energia.
- **Risco:** É a chance real de uma ameaça explorar uma vulnerabilidade, combinada com o tamanho do prejuízo que isso causaria.
  - *Exemplo:* Um servidor com dados bancários desatualizado e exposto à Internet tem risco alto. Já um computador desligado em um armário trancado tem risco muito menor.

### Analogia da Casa com Janela Aberta

- **Vulnerabilidade:** A janela da sala ficou destrancada.
- **Ameaça:** Um ladrão passando na rua ou uma chuva forte.
- **Risco:** A probabilidade de alguém entrar (ou de a chuva molhar os móveis) e o estrago resultante.

Não existe "risco zero" na Internet. O objetivo da segurança é **reduzir o risco** fechando vulnerabilidades, monitorando ameaças e preparando planos de resposta.

</section>

<section id="section-4">

## 4. Ameaças Comuns em Redes

Conhecer os ataques mais frequentes ajuda a identificar qual pilar da Tríade CIA está em perigo:

- **Phishing (Engenharia Social):** Mensagens falsas por e-mail, SMS ou aplicativos que tentam enganar você para roubar senhas ou códigos. Ataca principalmente a **confidencialidade**.
- **Interceptação (Sniffing / Man-in-the-Middle):** Um invasor captura ou modifica dados que passam sem criptografia em uma rede compartilhada. Ataca **confidencialidade** e **integridade**.
- **Ransomware:** Programa malicioso que criptografa arquivos da vítima e exige resgate para devolvê-los. Ataca a **disponibilidade** (e também a confidencialidade, se houver roubo prévio dos dados).
- **Negação de Serviço (DoS / DDoS):** Envio de milhões de pedidos falsos ao mesmo tempo para derrubar um site ou servidor. Ataca diretamente a **disponibilidade**.

### Boas Práticas do Dia a Dia

1. Mantenha sistemas, navegadores e roteadores sempre atualizados.
2. Use senhas únicas e longas, de preferência com gerenciador de senhas e MFA.
3. Desconfie de links urgentes pedindo confirmação de dados ou senhas.
4. Faça cópias de segurança (backups) regulares de arquivos importantes.

</section>
