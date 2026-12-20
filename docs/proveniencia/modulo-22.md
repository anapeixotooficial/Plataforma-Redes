# Ficha de Proveniência — Módulo 22 (`m22-seguranca-triade-cia`)

- **Título**: M22 — Fundamentos de Segurança: Tríade CIA e Ameaças
- **Status**: Rascunho completo — pendente revisão manual em leitor de tela e validação pedagógica
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| STALLINGS, W.; BROWN, L. *Segurança de Computadores: Princípios e Práticas*, 4ª ed., Pearson, 2018. | Cap. 1 (Tríade CIA, ameaças e controles) e Cap. 3–4 (Autenticação e controle de acesso) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 8 (Segurança em redes de computadores) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| NIST — *SP 800-30 Rev. 1: Guide for Conducting Risk Assessments* (`csrc.nist.gov`) | Definições de vulnerabilidade, ameaça e risco | Domínio público (governo dos EUA / NIST). |
| NIST — *SP 800-63B: Digital Identity Guidelines* (`pages.nist.gov`) | Fatores de autenticação e MFA | Domínio público (governo dos EUA / NIST). |
| ABNT NBR ISO/IEC 27000:2018 | Vocabulário de segurança da informação (CIA) | Norma técnica referenciada conceitualmente. |
| CERT.br / NIC.br — *Cartilha de Segurança para Internet* (`cartilha.cert.br`) | Exemplos práticos de phishing, ransomware e DDoS | Material público educacional do NIC.br. |

---

## 2. O que é Original neste Módulo
- Texto explicativo em português claro e acessível, estruturado com frases curtas e listas objetivas.
- Analogias cotidianas originais (envelope lacrado, lacre de frasco de remédio, luz elétrica, crachá na portaria e janela destrancada).
- Diagrama SVG inline da Tríade CIA criado do zero para a plataforma, com alto contraste, rótulos textuais explícitos e atributos `role="img"`, `<title>` e `<desc>`.
- Glossário com 8 termos essenciais e quiz interativo de 5 questões com feedback pedagógico imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| A Tríade CIA é composta por Confidencialidade, Integridade e Disponibilidade. | ABNT NBR ISO/IEC 27000:2018; Stallings & Brown (2018), Cap. 1. |
| Autenticação verifica a identidade (usando fatores como algo que você sabe, tem ou é), enquanto autorização define as permissões de acesso. | NIST SP 800-63B; Stallings & Brown (2018), Cap. 3–4. |
| Vulnerabilidade é uma fraqueza explorável; ameaça é o agente/evento potencial; risco combina probabilidade e impacto. | NIST SP 800-30 Rev. 1. |
| O princípio do menor privilégio limita o acesso de cada conta ao mínimo necessário para sua tarefa. | Stallings & Brown (2018), Cap. 4; NIST SP 800-53 (AC-6). |
| Phishing, interceptação, ransomware e DoS/DDoS afetam diferentes pilares da Tríade CIA. | CERT.br (*Cartilha de Segurança para Internet*); Kurose & Ross (2020), Cap. 8. |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Testar a leitura do diagrama SVG (`svg-m22-title` e `svg-m22-desc`) em leitor de tela (NVDA ou VoiceOver).
- [ ] Verificar contraste visual das cores `#003366`, `#0066cc`, `#e6f0fa` e `#fff4cc` com texto `#ffffff`/`#1a1a1a` no tema final do site.
- [ ] Conferir se deseja adicionar exemplos específicos do ambiente escolar ou universitário na seção 4.
