---
layout: layouts/module.njk
order: 30
moduleId: m30
title: "M30 — Acessibilidade Digital (WCAG), LGPD e Cidadania na Web"
subtitle: "Os 4 Princípios WCAG (POUR), a LBI, Direitos Básicos na LGPD e Inclusão Digital"
summary: "Conheça os 4 princípios WCAG (POUR), a Lei Brasileira de Inclusão (LBI), os direitos básicos na LGPD e o papel da cidadania digital."
description: "Módulo 30 — Acessibilidade Digital (WCAG), LGPD e Cidadania na Web. Aprenda sobre inclusão digital, POUR, LBI e proteção de dados com quiz interativo."
navLinks:
  - label: "← Voltar"
    href: "/"
  - label: "Princípios WCAG (POUR)"
    href: "#section-1"
  - label: "LBI e Acessibilidade"
    href: "#section-2"
  - label: "Seus Dados e a LGPD"
    href: "#section-3"
  - label: "Cidadania e Inclusão"
    href: "#section-4"
  - label: "Glossário"
    href: "#glossary"
  - label: "Quiz"
    href: "#quiz"
  - label: "Referências"
    href: "#references"
---

<section id="section-1">

## 1. Acessibilidade Digital e os 4 Princípios WCAG (POUR)

**Acessibilidade digital** significa projetar sites, aplicativos e redes para que **todas as pessoas** consigam usar — incluindo pessoas com deficiência visual, auditiva, motora, cognitiva ou dislexia.

A referência internacional usada no mundo todo são as diretrizes **WCAG** (*Web Content Accessibility Guidelines*), mantidas pelo W3C. Elas se apoiam em **4 princípios**, fáceis de lembrar pela sigla **POUR**:

- **P — Perceptível:** A informação precisa ser percebida por diferentes sentidos. Exemplos: texto alternativo (`alt`) em imagens, legendas em vídeos e bom contraste entre texto e fundo.
- **O — Operável:** Todas as funções devem poder ser usadas sem depender apenas do mouse. Exemplos: navegação completa pelo teclado (`Tab`, `Enter`), foco visível e tempo adequado para leitura.
- **C / U — Compreensível (*Understandable*):** O conteúdo e a interface devem ser claros e previsíveis. Exemplos: linguagem simples, títulos bem organizados e mensagens de erro que explicam como corrigir.
- **R — Robusto:** O código da página deve funcionar bem em diferentes navegadores e com **tecnologias assistivas**, como leitores de tela (NVDA, VoiceOver, TalkBack) e ampliadores.

### Diagrama dos 4 Pilares WCAG (POUR)

<div class="diagram-container">
  <h3>Os Quatro Princípios da Acessibilidade Web (WCAG — POUR)</h3>
  <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-m30-title svg-m30-desc">
    <title id="svg-m30-title">Diagrama dos quatro princípios WCAG: Perceptível, Operável, Compreensível e Robusto</title>
    <desc id="svg-m30-desc">No topo, uma barra central com o título Web Acessível para Todos (WCAG 2.2 AA). Abaixo dela, quatro colunas conectadas representam os quatro pilares POUR: 1. Perceptível (texto alternativo, legendas e contraste); 2. Operável (uso por teclado e foco visível); 3. Compreensível (linguagem clara e navegação previsível); 4. Robusto (compatível com leitores de tela e tecnologias assistivas).</desc>

    <!-- Cabeçalho superior -->
    <rect x="60" y="18" width="680" height="52" rx="8" fill="#003366" stroke="#1a1a1a" stroke-width="2"/>
    <text x="400" y="42" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="16">Web Acessível para Todos — WCAG 2.2 (Princípios POUR)</text>
    <text x="400" y="60" text-anchor="middle" fill="#ffffff" font-size="12">Quatro pilares que removem barreiras digitais</text>

    <!-- Linhas conectoras -->
    <line x1="115" y1="70" x2="115" y2="100" stroke="#1a1a1a" stroke-width="2"/>
    <line x1="305" y1="70" x2="305" y2="100" stroke="#1a1a1a" stroke-width="2"/>
    <line x1="495" y1="70" x2="495" y2="100" stroke="#1a1a1a" stroke-width="2"/>
    <line x1="685" y1="70" x2="685" y2="100" stroke="#1a1a1a" stroke-width="2"/>

    <!-- Pilar 1: Perceptível -->
    <rect x="25" y="100" width="180" height="160" rx="8" fill="#e6f0fa" stroke="#003366" stroke-width="2"/>
    <rect x="25" y="100" width="180" height="36" rx="6" fill="#0066cc"/>
    <text x="115" y="123" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">P — Perceptível</text>
    <text x="115" y="160" text-anchor="middle" fill="#1a1a1a" font-size="12">• Texto alt em imagens</text>
    <text x="115" y="184" text-anchor="middle" fill="#1a1a1a" font-size="12">• Legendas em vídeos</text>
    <text x="115" y="208" text-anchor="middle" fill="#1a1a1a" font-size="12">• Alto contraste visual</text>
    <text x="115" y="232" text-anchor="middle" fill="#1a1a1a" font-size="12">• Não só cor</text>

    <!-- Pilar 2: Operável -->
    <rect x="215" y="100" width="180" height="160" rx="8" fill="#ffffff" stroke="#003366" stroke-width="2"/>
    <rect x="215" y="100" width="180" height="36" rx="6" fill="#003366"/>
    <text x="305" y="123" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">O — Operável</text>
    <text x="305" y="160" text-anchor="middle" fill="#1a1a1a" font-size="12">• 100% via teclado</text>
    <text x="305" y="184" text-anchor="middle" fill="#1a1a1a" font-size="12">• Foco sempre visível</text>
    <text x="305" y="208" text-anchor="middle" fill="#1a1a1a" font-size="12">• Sem armadilhas</text>
    <text x="305" y="232" text-anchor="middle" fill="#1a1a1a" font-size="12">• Botões clicáveis</text>

    <!-- Pilar 3: Compreensível -->
    <rect x="405" y="100" width="180" height="160" rx="8" fill="#e6f0fa" stroke="#003366" stroke-width="2"/>
    <rect x="405" y="100" width="180" height="36" rx="6" fill="#0066cc"/>
    <text x="495" y="123" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">U — Compreensível</text>
    <text x="495" y="160" text-anchor="middle" fill="#1a1a1a" font-size="12">• Linguagem simples</text>
    <text x="495" y="184" text-anchor="middle" fill="#1a1a1a" font-size="12">• Menus consistentes</text>
    <text x="495" y="208" text-anchor="middle" fill="#1a1a1a" font-size="12">• Erros claros</text>
    <text x="495" y="232" text-anchor="middle" fill="#1a1a1a" font-size="12">• Títulos em ordem</text>

    <!-- Pilar 4: Robusto -->
    <rect x="595" y="100" width="180" height="160" rx="8" fill="#ffffff" stroke="#003366" stroke-width="2"/>
    <rect x="595" y="100" width="180" height="36" rx="6" fill="#003366"/>
    <text x="685" y="123" text-anchor="middle" fill="#ffffff" font-weight="bold" font-size="14">R — Robusto</text>
    <text x="685" y="160" text-anchor="middle" fill="#1a1a1a" font-size="12">• HTML semântico</text>
    <text x="685" y="184" text-anchor="middle" fill="#1a1a1a" font-size="12">• Leitores de tela</text>
    <text x="685" y="208" text-anchor="middle" fill="#1a1a1a" font-size="12">• Atributos ARIA</text>
    <text x="685" y="232" text-anchor="middle" fill="#1a1a1a" font-size="12">• Vários navegadores</text>
  </svg>
</div>

</section>

<section id="section-2">

## 2. A Lei Brasileira de Inclusão (LBI) na Web

No Brasil, acessibilidade digital não é apenas boa prática: é um **direito previsto em lei**.

A **Lei Brasileira de Inclusão da Pessoa com Deficiência (LBI — Lei nº 13.146/2015)**, especialmente no seu **artigo 63**, determina que é obrigatória a acessibilidade nos sites da Internet mantidos por empresas com sede ou representação comercial no País ou por órgãos de governo, para uso da pessoa com deficiência, garantindo acesso às informações disponíveis conforme as melhores práticas e diretrizes de acessibilidade adotadas internacionalmente.

### Analogia da Rampa na Calçada

Uma rampa na calçada foi pensada para pessoas em cadeira de rodas, mas também ajuda quem empurra um carrinho de bebê, carrega malas ou tem dificuldade para subir degraus. Na Web acontece o mesmo: legendas ajudam pessoas surdas e também quem está em um ônibus barulhento; textos claros ajudam pessoas com dislexia e também qualquer iniciante.

</section>

<section id="section-3">

## 3. Privacidade e Direitos Básicos na LGPD

Sempre que você cria uma conta, faz uma compra ou acessa um site, dados pessoais circulam pela rede. No Brasil, a **Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)** estabelece regras sobre como empresas e órgãos públicos podem coletar, guardar e usar esses dados.

*(Nota educativa: esta seção apresenta apenas uma visão geral informativa sobre cidadania digital e **não substitui aconselhamento jurídico**.)*

### O que São Dados Pessoais?

São informações que identificam ou podem identificar você: nome, CPF, e-mail, telefone, endereço IP e localização. A lei também protege **dados sensíveis**, como informações sobre saúde, biometria, religião ou opinião política, que exigem cuidado ainda maior.

### Direitos Básicos do Titular (Art. 18 da LGPD)

Como cidadão (titular dos dados), você tem direitos como:

- **Confirmação e acesso:** Saber se uma organização possui seus dados e pedir acesso a eles.
- **Correção:** Pedir a atualização de dados incompletos, inexatos ou desatualizados.
- **Eliminação ou anonimização:** Solicitar a exclusão de dados desnecessários ou tratados com seu consentimento, respeitando as exceções previstas em lei.
- **Revogação do consentimento:** Retirar a permissão que você deu antes para o uso de um dado.
- **Informação sobre compartilhamento:** Saber com quais entidades públicas ou privadas seus dados foram compartilhados.

</section>

<section id="section-4">

## 4. Inclusão Digital e Cidadania na Web

Aprender como as redes funcionam — desde cabos e roteadores até segurança, nuvem e acessibilidade — é também um ato de **cidadania digital**.

### O que é Inclusão Digital de Verdade?

Inclusão digital não significa apenas ter um celular conectado. Ela envolve três pilares:

1. **Acesso:** Conexão estável e equipamentos adequados.
2. **Acessibilidade:** Sites, serviços públicos e materiais educativos que todas as pessoas consigam ler e operar sem barreiras.
3. **Letramento digital:** Saber avaliar informações, proteger sua privacidade, reconhecer golpes e participar da sociedade conectada com autonomia e respeito.

### Seu Papel na Rede

A Internet é construída diariamente por quem a utiliza e por quem a desenvolve. Ao aplicar boas práticas de segurança, respeitar a privacidade alheia e exigir — ou construir — páginas acessíveis, você ajuda a tornar a Web um espaço mais justo e aberto para todos.

</section>
