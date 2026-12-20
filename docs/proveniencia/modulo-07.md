# Ficha de Proveniência — Módulo 07 (`m07-enderecamento-ipv4`)

- **Título**: M07 — Endereçamento IPv4 na Prática
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 4 (Camada de Rede — Plano de Dados e IPv4) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 5 (Camada de Rede e endereçamento IP) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| FOROUZAN, B. A.; FEGAN, S. C. *Protocolo TCP/IP*, 3ª ed., AMGH, 2010. | Estrutura de endereços IPv4 e blocos especiais | Copyright — uso restrito a consulta conceitual. |
| IETF RFC 791 (IPv4), RFC 1918 (IPs privados), RFC 3927 (Link-Local 169.254.0.0/16) | Normas técnicas de formato, faixas privadas e link-local | Especificações técnicas abertas (IETF Trust). |
| IANA *IPv4 Special-Purpose Address Registry* (`iana.org`) | Registros de loopback (`127.0.0.0/8`), `0.0.0.0` e esgotamento do pool central (2011) | Documentação pública técnica da IANA. |

---

## 2. O que é Original neste Módulo
- Explicação passo a passo em português claro e frases curtas, adaptada para leitura acessível e pessoas com dislexia.
- Analogia didática do condomínio (endereço da portaria vs. número do apartamento) para diferenciar IP público e IP privado.
- Diagrama SVG inline original (`viewBox="0 0 800 280"`) da anatomia de 32 bits em 4 octetos, com alto contraste, `role="img"`, `<title>` e `<desc>`.
- Glossário de 7 termos e Quiz interativo de 5 questões com feedback explicativo imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Um endereço IPv4 possui 32 bits divididos em 4 octetos de 8 bits (valores de 0 a 255). | RFC 791; Forouzan (2010). |
| As faixas privadas IPv4 são `10.0.0.0/8`, `172.16.0.0/12` e `192.168.0.0/16` e não são roteadas na Internet pública. | RFC 1918. |
| O endereço `127.0.0.1` (faixa `127.0.0.0/8`) é reservado para loopback local. | IANA IPv4 Special-Purpose Address Registry; RFC 1122. |
| A faixa `169.254.0.0/16` é usada para autoconfiguração link-local (APIPA) quando não há resposta DHCP. | RFC 3927. |
| O total teórico de endereços IPv4 é 2³² (4.294.967.296), e o estoque central da IANA se esgotou em 2011. | IANA / NIC.br (`ipv6.br`); Kurose & Ross (2020), Cap. 4. |

---

## 4. Pendências para Revisão Manual
- [ ] Validar a leitura do diagrama SVG (`svg-m07-title` e `svg-m07-desc`) em leitor de tela (NVDA ou VoiceOver).
- [ ] Conferir se a exibição dos valores binários no diagrama mantém boa legibilidade em telas móveis estreitas.
- [ ] Revisar o quiz em modo teclado apenas (Tab/Enter/Espaço) no build final do Eleventy.
