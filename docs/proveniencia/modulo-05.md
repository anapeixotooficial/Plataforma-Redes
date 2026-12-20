# Ficha de Proveniência — Módulo 05 (`m05-mac-ethernet`)

- **Título**: M05 — Endereçamento MAC e Ethernet
- **Status**: Criado (Lote 1) — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 4 (Subcamada MAC, Ethernet IEEE 802.3, switches com autoaprendizado) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 6 (Camada de enlace: endereços MAC, quadros Ethernet, tabela de switch) | Copyright — uso restrito a consulta conceitual. |
| FOROUZAN, B. A. *Comunicação de Dados e Redes de Computadores*, 4ª ed., McGraw-Hill, 2008. | Endereçamento físico, unicast/multicast/broadcast | Copyright — uso restrito a consulta conceitual. |
| IEEE Std 802.3 (`ieee802.org/3/`) e IEEE Registration Authority (`standards.ieee.org/products-programs/regauth/`) | Estrutura do quadro Ethernet e blocos OUI de 24 bits | Normas técnicas citadas como referência. |
| W3C — *WCAG 2.2 Level AA* (`w3.org/TR/WCAG22/`) | Contraste e acessibilidade do diagrama SVG | W3C Document License (referência normativa). |

---

## 2. O que é Original neste Módulo
- Texto explicativo autoral com frases curtas e analogia didática (MAC como RG/CPF fixo do aparelho vs. IP como endereço postal).
- Explicação passo a passo do algoritmo de aprendizado da Tabela CAM/MAC em switches.
- Diagrama SVG original da anatomia do quadro Ethernet IEEE 802.3 (Preâmbulo, MAC Destino, MAC Origem, Tipo, Payload e FCS) com rótulos explícitos de tamanho em bytes, `<title>` e `<desc>`.
- Glossário com 8 termos e Quiz de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Endereços MAC possuem 48 bits (6 bytes), representados em 12 dígitos hexadecimais, sendo os primeiros 24 bits o OUI do fabricante. | IEEE Std 802.3; IEEE Registration Authority. |
| Um quadro Ethernet II / IEEE 802.3 padrão contém Preâmbulo (8 bytes incluindo SFD), MAC Destino (6 B), MAC Origem (6 B), Tipo/Comprimento (2 B), Payload (46–1500 B) e FCS (4 B). | IEEE Std 802.3; Kurose & Ross (2020), Cap. 6. |
| O switch constrói sua tabela MAC/CAM lendo o MAC de origem dos quadros recebidos e faz flooding quando o MAC de destino é desconhecido. | Kurose & Ross (2020), Cap. 6; Tanenbaum & Feamster (2021), Cap. 4. |
| O endereço MAC de broadcast na Camada 2 é `FF:FF:FF:FF:FF:FF` (todos os bits iguais a 1). | IEEE Std 802.3; Forouzan (2008). |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Conferir leitura em voz alta do diagrama SVG (`#svg-m05-title` e `#svg-m05-desc`) em leitor de tela.
- [ ] Avaliar se vale mencionar em versão futura a randomização de endereço MAC usada por celulares modernos para privacidade em redes Wi-Fi públicas.
- [ ] Verificar legibilidade do diagrama horizontal do quadro Ethernet em telas estreitas.
