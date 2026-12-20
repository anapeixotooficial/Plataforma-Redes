# Ficha de Proveniência — Módulo 21 (`m21-sdn-redes-software`)

- **Título**: M21 — Redes Definidas por Software (SDN)
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 4 e Cap. 5 (Encaminhamento generalizado, OpenFlow e plano de controle SDN) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 5 (Redes Definidas por Software e programabilidade) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF RFC 7426 (*SDN: Layers and Architecture Terminology*) | Definição de planos de aplicação, controle e dados, além de interfaces northbound/southbound | Especificação técnica aberta (IETF Trust). |
| Open Networking Foundation (ONF) — *OpenFlow Switch Specification* | Modelo de tabelas de fluxo Match-Action e contadores | Especificação aberta (ONF). |

---

## 2. O que é Original neste Módulo
- Texto explicativo acessível em pt-BR, estruturado em frases curtas para facilitar a leitura por iniciantes e pessoas com dislexia.
- Analogia original do trânsito urbano (guardas isolados em cada esquina vs. central inteligente coordenando todos os semáforos).
- Diagrama SVG inline (`svg-m21`) criado do zero ilustrando as três camadas SDN (Aplicações, Controlador Centralizado e Switches do Plano de Dados) e as APIs Northbound/Southbound (OpenFlow), com alto contraste e rótulos textuais explícitos.
- Glossário de 8 termos e Quiz interativo de 5 questões com feedback imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| SDN separa logicamente o plano de controle (centralizado em software) do plano de dados (encaminhamento rápido nos switches). | RFC 7426; Kurose & Ross (2020), Cap. 5. |
| A arquitetura SDN organiza-se em plano de aplicações, plano de controle e plano de dados, interligados por APIs northbound (ex.: REST) e southbound (ex.: OpenFlow). | RFC 7426; Tanenbaum & Feamster (2021), Cap. 5. |
| O protocolo OpenFlow programa switches por meio de tabelas de fluxo baseadas em Match, Action e Counters. | ONF OpenFlow Switch Specification; Kurose & Ross (2020), Cap. 4. |
| Controladores SDN em produção são implantados em cluster redundante para evitar ponto único de falha. | Kurose & Ross (2020), Cap. 5; boas práticas de arquitetura SDN. |

---

## 4. Pendências para Revisão Manual
- [ ] Validar a leitura em voz alta do diagrama `svg-m21` em leitor de tela (NVDA/VoiceOver).
- [ ] Conferir na renderização final do Eleventy se os textos do SVG permanecem nítidos em telas estreitas.
