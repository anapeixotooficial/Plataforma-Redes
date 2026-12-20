# Ficha de Proveniência — Módulo 02 (`m02-hardware-rede`)

- **Título**: M02 — Hardware de Rede: Switch, Roteador e Ponto de Acesso
- **Status**: Criado (Lote 1) — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 4 (Subcamada de acesso ao meio: hubs, switches) e Cap. 5 (Roteadores) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 1 (Borda e núcleo da rede), Cap. 4 (Roteadores) e Cap. 6 (Switches de camada de enlace) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| COMER, D. E. *Redes de Computadores e Internet*, 6ª ed., Bookman, 2016. | Hardware de acesso, NICs, comutadores e roteamento | Copyright — uso restrito a consulta conceitual. |
| IEEE Std 802.3 (`standards.ieee.org`) | Interfaces Ethernet cabeadas e operação de comutação | Norma técnica citada como referência. |
| ITU-T G.984 (GPON) (`itu.int`) | Função de terminais ópticos ONT em redes de fibra | Recomendação internacional citada como referência. |
| W3C — *WCAG 2.2 Level AA* (`w3.org/TR/WCAG22/`) | Contraste, rótulos textuais e acessibilidade de diagramas SVG | W3C Document License (referência normativa). |

---

## 2. O que é Original neste Módulo
- Texto explicativo autoral em linguagem simples, com frases curtas e foco em acessibilidade cognitiva.
- Analogias didáticas (porta da casa para NIC; salão barulhento vs. telefonista para hub vs. switch; caixa "tudo-em-um" doméstica vs. equipamentos separados em escolas).
- Diagrama SVG inline autoral mostrando o fluxo Internet → Modem/ONT → Roteador → Switch/AP → Dispositivos, com `role="img"`, `<title>`, `<desc>` e diferenciação por traço contínuo/tracejado além de rótulos textuais.
- Glossário com 8 termos e Quiz de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| A placa de rede (NIC) converte dados digitais internos em sinais elétricos, ópticos ou de rádio e possui um endereço MAC de fábrica. | Tanenbaum & Feamster (2021), Cap. 4; IEEE 802.3. |
| Hubs repetem sinais recebidos para todas as portas, compartilhando o domínio de colisão; switches encaminham quadros apenas para a porta de destino usando endereços MAC. | Kurose & Ross (2020), Cap. 6; Tanenbaum & Feamster (2021), Cap. 4. |
| Roteadores interligam redes diferentes usando endereços IP e tabelas de roteamento. | Kurose & Ross (2020), Cap. 4; Comer (2016). |
| A ONT converte pulsos luminosos de redes ópticas passivas (GPON) em sinais digitais Ethernet para a rede local. | ITU-T G.984 (GPON). |
| Equipamentos residenciais combinam modem/ONT, roteador, switch e ponto de acesso Wi-Fi em um único gabinete, enquanto ambientes corporativos costumam separá-los. | Comer (2016); prática consolidada de arquitetura LAN/WLAN. |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Testar a leitura do diagrama SVG (`#svg-m02-title` e `#svg-m02-desc`) em leitor de tela (NVDA/VoiceOver).
- [ ] Validar se a distinção entre "roteador doméstico tudo-em-um" e "equipamentos separados" está clara para turmas iniciantes.
- [ ] Conferir contraste visual das caixas e legendas do SVG nos temas claro e escuro da plataforma.
