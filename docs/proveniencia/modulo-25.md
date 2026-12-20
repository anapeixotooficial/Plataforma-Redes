# Ficha de Proveniência — Módulo 25 (`m25-ids-ips-intrusoes`)

- **Título**: M25 — Detecção e Prevenção de Intrusões (IDS e IPS)
- **Status**: Rascunho completo — pendente revisão manual em leitor de tela e validação pedagógica
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| NIST — *SP 800-94: Guide to Intrusion Detection and Prevention Systems (IDPS)* (`csrc.nist.gov`) | Arquitetura passiva vs. inline, assinaturas vs. anomalias, falsos positivos/negativos e tuning | Domínio público (governo dos EUA / NIST). |
| STALLINGS, W.; BROWN, L. *Segurança de Computadores: Princípios e Práticas*, 4ª ed., Pearson, 2018. | Detecção de intrusões (IDS/IPS) e gestão de alertas | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 8 (Sistemas de detecção de intrusões) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| Documentação aberta Suricata (`suricata.io`) e Snort (`snort.org`) | Referência a ferramentas abertas amplamente usadas em ensino | Projetos de código aberto citados apenas como referência externa. |

---

## 2. O que é Original neste Módulo
- Explicações em linguagem simples voltadas a iniciantes e leitores com dislexia.
- Analogias didáticas (câmera com alarme vs. segurança na catraca; mural de procurados; regulagem de alarme de carro).
- Diagrama SVG inline comparando o posicionamento passivo (IDS com SPAN/TAP) e inline (IPS) criado do zero com `role="img"`, `<title>` e `<desc>`.
- Glossário com 8 termos e quiz de 5 questões com feedback pedagógico imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O IDS opera de forma passiva sobre uma cópia do tráfego (SPAN/TAP) e gera alertas; o IPS opera inline e pode bloquear tráfego malicioso em tempo real. | NIST SP 800-94, Seções 2 e 4. |
| Detecção por assinaturas identifica padrões conhecidos com alta precisão, mas tem limitação frente a ataques inéditos; detecção por anomalias compara com uma linha de base. | NIST SP 800-94, Seção 2.2; Stallings & Brown (2018). |
| Falsos positivos alertam ou bloqueiam tráfego legítimo; falsos negativos deixam ataques reais passarem sem detecção. | NIST SP 800-94, Seção 2.2 e 6. |
| A centralização de alertas em SIEM e o ajuste fino (tuning) reduzem fadiga de alertas e melhoram a resposta a incidentes. | NIST SP 800-94; Stallings & Brown (2018). |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Testar a leitura do diagrama SVG (`svg-m25-title` e `svg-m25-desc`) em leitor de tela (NVDA ou VoiceOver).
- [ ] Conferir se deseja incluir um exemplo ilustrativo simples de regra de alerta (estilo pseudocódigo) em uma versão futura.
