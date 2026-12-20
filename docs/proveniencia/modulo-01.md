# Ficha de Proveniência — Módulo 01 (`m01-fundamentos-redes`)

- **Título**: M01 — Como a Internet Funciona
- **Status**: Revisado (Etapa 3) — pendente revisão manual em leitor de tela pela autora
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 1 (Introdução e modelos de referência TCP/IP) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 1 (Redes de computadores e a Internet), Cap. 2 (DNS), Cap. 4–5 (Roteamento/BGP) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| FOROUZAN, B. A.; FEGAN, S. C. *Protocolo TCP/IP*, 3ª ed., AMGH, 2010. | Visão geral da pilha TCP/IP e encapsulamento | Copyright — uso restrito a consulta conceitual. |
| IETF RFC Editor (`rfc-editor.org`) — RFC 791 (IPv4), RFC 9293 (TCP), RFC 1034/1035 (DNS), RFC 4271 (BGP-4) | Conceitos fundamentais de IP, TCP, DNS e BGP | Especificações técnicas abertas (IETF Trust). |
| W3C — *WCAG 2.2 Level AA* (`w3.org/TR/WCAG22/`) | Diretrizes de acessibilidade da página e do quiz | W3C Document License (referência normativa). |
| IBGE — *PNAD Contínua: Acesso à Internet e à Televisão* (2023) | Cenário de conectividade nos domicílios brasileiros | Dados públicos governamentais. |
| BigDataCorp & Movimento Web para Todos — *Pesquisa de Acessibilidade de Sites Brasileiros* | Panorama de barreiras de acessibilidade em sites ativos no Brasil | Relatório público citado como fonte secundária/primária de estatística. |

---

## 2. O que é Original neste Módulo
- Texto explicativo em linguagem simples voltada a iniciantes e pessoas com dislexia.
- Analogias didáticas (carta registrada vs. gritar na rua; carta dentro de envelope/caixa; lista telefônica; carteiros inteligentes).
- Diagrama SVG inline do fluxo de pacotes criado do zero para a plataforma (com `role="img"`, `<title>`, `<desc>` e rótulos textuais).
- Glossário de 8 termos e Quiz interativo de 5 questões com feedback explicativo imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| A ARPANET começou em 1969 nos EUA como projeto de pesquisa em redes de pacotes. | Tanenbaum & Feamster (2021), Cap. 1; Kurose & Ross (2020), Cap. 1. |
| O modelo TCP/IP organiza a comunicação em 4 camadas (Aplicação, Transporte, Internet, Enlace/Física) usando encapsulamento. | RFC 1122; Kurose & Ross (2020), Cap. 1; Forouzan (2010). |
| TCP garante entrega ordenada e confiável; UDP prioriza baixa sobrecarga sem garantia de entrega. | RFC 9293 (TCP) e RFC 768 (UDP). |
| O DNS traduz nomes de domínio em endereços IP através de hierarquia (Raiz, TLD, Autoridade e Recursivos). | RFC 1034 / RFC 1035. |
| Roteadores consultam tabelas de roteamento e o BGP troca rotas entre sistemas autônomos na Internet. | RFC 4271 (BGP-4); Kurose & Ross (2020), Cap. 5. |
| Menos de 3% dos sites brasileiros ativos passam em todos os testes automatizados de acessibilidade. | BigDataCorp & Movimento Web para Todos (*Pesquisa de Acessibilidade de Sites Brasileiros* — edição recente apontou 2,9% em ~26,3 milhões de sites). *(Substituiu a afirmação anterior não verificada de "32%".)* |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Conferir leitura em voz alta no leitor de tela (NVDA ou VoiceOver) do diagrama SVG (`<title>` + `<desc>`) e dos anúncios `aria-live="polite"` do quiz.
- [ ] Revisar se a afirmação *"mais de 5 bilhões de dispositivos"* na seção 1 deve ser ajustada para *"mais de 5 bilhões de usuários"* (dado ITU/UIT) ou *"dezenas de bilhões de dispositivos conectados"*.
- [ ] Decidir qual texto definitivo deseja manter no rodapé da página (atualmente o M01 legado ainda menciona IFBA e a raiz menciona ROCKYTREE — serão unificados no layout único da Etapa 4).
