# Ficha de Proveniência — Módulo 27 (`m27-ataques-comuns`)

- **Título**: M27 — Ataques Comuns: Phishing, Engenharia Social e DDoS
- **Status**: Rascunho completo (Batch 6) — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| CERT.br / NIC.br — *Cartilha de Segurança para Internet* (`cartilha.cert.br`) | Capítulos de Golpes na Internet, Ataques na Internet (DoS/DDoS) e Códigos Maliciosos (Malware/Ransomware) | Material educativo público do NIC.br; consultado como referência conceitual sem cópia literal. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 1 (Redes sob ataque) e Cap. 8 (Segurança em redes) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| STALLINGS, W. *Criptografia e Segurança de Redes*, 6ª ed., Pearson, 2015. | Classificação de malware e ataques de negação de serviço | Copyright — uso restrito a consulta conceitual. |
| NIST SP 800-83 Rev. 1 — *Guide to Malware Incident Prevention and Handling* | Boas práticas de prevenção e backups contra malware | Publicação governamental de domínio público (EUA). |

---

## 2. O que é Original neste Módulo
- Texto didático em português simples, com frases curtas e linguagem amigável para pessoas com dislexia.
- Analogias originais (crachá falso para engenharia social, cofre trancado para ransomware, loja lotada para DoS/DDoS).
- Diagrama SVG inline (`viewBox="0 0 800 280"`) criado do zero ilustrando um ataque DDoS via botnet e o impacto sobre um usuário legítimo, com alto contraste e rótulos textuais explícitos.
- Glossário de 8 termos e quiz de 5 questões com feedback imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Engenharia social explora fatores humanos (urgência, medo, autoridade) para obter dados ou acesso. | CERT.br (*Cartilha de Segurança para Internet* — Golpes na Internet). |
| Sites falsos de phishing também podem usar HTTPS (cadeado), por isso é essencial verificar o domínio. | CERT.br (*Fascículo Phishing e Outros Golpes*). |
| Ransomware criptografa arquivos e exige resgate; backups externos e atualizações são defesas essenciais. | CERT.br (*Fascículo Códigos Maliciosos*) e CISA (*Stop Ransomware*). |
| Ataques DDoS utilizam múltiplos dispositivos comprometidos (botnets) para esgotar recursos de um servidor alvo. | CERT.br (*Ataques na Internet*); Kurose & Ross (2020), Cap. 1. |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Testar a leitura do diagrama SVG (`svg-m27-title` e `svg-m27-desc`) em leitor de tela (NVDA ou VoiceOver).
- [ ] Verificar se deseja adicionar exemplos locais de canais oficiais de denúncia de golpes digitais no Brasil.
- [ ] Validar contraste visual do diagrama no modo claro e no modo escuro/alto contraste da plataforma.
