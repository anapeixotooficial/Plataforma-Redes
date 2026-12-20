# Ficha de Proveniência — Módulo 19 (`m19-vlans-segmentacao`)

- **Título**: M19 — VLANs e Segmentação de Redes
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 6 (Switches Ethernet, domínios de broadcast e VLANs) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 4 (VLANs e padrão IEEE 802.1Q) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IEEE Std 802.1Q (*Bridges and Bridged Networks*) | Formato da tag de 4 bytes, VLAN ID de 12 bits, portas access e trunk | Norma técnica internacional (referência normativa). |

---

## 2. O que é Original neste Módulo
- Texto explicativo em linguagem simples e frases curtas, focado em cenários práticos (Visitantes, Financeiro e Servidores).
- Analogia original do prédio comercial com um único elevador físico e crachás por andar.
- Diagrama SVG inline (`svg-m19`) criado do zero ilustrando dois switches interligados por cabo Trunk IEEE 802.1Q e portas Access para VLANs 10, 20 e 30, com alto contraste e rótulos textuais explícitos.
- Glossário de 7 termos e Quiz interativo de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O padrão IEEE 802.1Q adiciona uma tag de 4 bytes no quadro Ethernet contendo um VLAN ID (VID) de 12 bits (valores usuais de 1 a 4094). | IEEE Std 802.1Q; Kurose & Ross (2020), Cap. 6. |
| Cada VLAN constitui um domínio de broadcast isolado na Camada 2. | Kurose & Ross (2020), Cap. 6; Tanenbaum & Feamster (2021), Cap. 4. |
| Portas Access operam sem tag para um único grupo (dispositivos finais); portas Trunk carregam quadros marcados com 802.1Q de múltiplas VLANs. | IEEE Std 802.1Q. |
| A comunicação entre VLANs distintas requer roteamento na Camada 3 (roteador, switch L3 ou firewall). | Kurose & Ross (2020), Cap. 6. |

---

## 4. Pendências para Revisão Manual
- [ ] Validar a leitura em voz alta do diagrama `svg-m19` em leitor de tela (NVDA/VoiceOver).
- [ ] Conferir se as etiquetas de VLAN (10, 20 e 30) permanecem legíveis em telas móveis (zoom 200%).
