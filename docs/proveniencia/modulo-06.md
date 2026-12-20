# Ficha de Proveniência — Módulo 06 (`m06-wifi-redes-sem-fio`)

- **Título**: M06 — Redes Sem Fio: Wi-Fi e Segurança Básica
- **Status**: Criado (Lote 1) — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 4 (IEEE 802.11, canais e segurança sem fio) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 7 (Redes sem fio 802.11, SSID, segurança) | Copyright — uso restrito a consulta conceitual. |
| IEEE Std 802.11 (`ieee802.org/11/`) | Gerações 802.11n/ac/ax/be e canais de rádio | Norma técnica citada como referência. |
| Wi-Fi Alliance (`wi-fi.org/discover-wi-fi/security`) | Nomenclatura Wi-Fi 4–7, banda de 6 GHz e segurança WPA2/WPA3 (SAE) | Documentação técnica pública citada como referência. |
| CERT.br — *Cartilha de Segurança para Internet* (`cartilha.cert.br`) | Boas práticas para configuração segura de roteadores Wi-Fi | Material educativo público do NIC.br/CERT.br. |
| W3C — *WCAG 2.2 Level AA* (`w3.org/TR/WCAG22/`) | Contraste, rótulos textuais e acessibilidade SVG | W3C Document License (referência normativa). |

---

## 2. O que é Original neste Módulo
- Texto explicativo autoral em linguagem acessível e frases curtas sobre gerações Wi-Fi, bandas, canais e segurança básica.
- Analogia didática original das três estradas para explicar alcance vs. velocidade nas bandas de 2,4 GHz, 5 GHz e 6 GHz.
- Diagrama SVG comparativo de barras horizontais criado do zero, com rótulos textuais explícitos, alto contraste, `<title>` e `<desc>`.
- Glossário com 8 termos e Quiz de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Wi-Fi é baseado na família de padrões IEEE 802.11 (Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6/6E = 802.11ax, Wi-Fi 7 = 802.11be). | IEEE 802.11; Wi-Fi Alliance. |
| A banda de 2,4 GHz oferece maior alcance através de obstáculos, mas menor largura de banda e mais interferência; 5 GHz e 6 GHz oferecem maior velocidade e menos congestionamento com alcance menor. | Tanenbaum & Feamster (2021), Cap. 4; Wi-Fi Alliance. |
| Na banda de 2,4 GHz, os canais 1, 6 e 11 são os três canais clássicos que não se sobrepõem. | IEEE 802.11; Gast (2005). |
| WEP e WPA são obsoletos; WPA2 (AES/CCMP) ainda é amplamente usado e WPA3 (com SAE) é o padrão atual mais resistente a ataques de dicionário offline. | Wi-Fi Alliance — WPA3 Specification; CERT.br. |
| Trocar a senha padrão de administrador, atualizar firmware e usar rede de visitantes (Guest) são boas práticas recomendadas para segurança doméstica. | CERT.br — Cartilha de Segurança para Internet. |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Conferir leitura em voz alta do diagrama SVG (`#svg-m06-title` e `#svg-m06-desc`) em leitor de tela.
- [ ] Verificar se as barras horizontais do SVG mantêm boa legibilidade em telas pequenas (mobile).
- [ ] Avaliar se deseja acrescentar, em revisão futura, uma breve nota sobre regulamentação da faixa de 6 GHz no Brasil pela Anatel.
