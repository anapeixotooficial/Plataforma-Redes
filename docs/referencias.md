# Base de Referências Bibliográficas — Plataforma de Letramento em Redes

Este documento reúne as referências técnicas, especificações abertas (RFCs/W3C), normas brasileiras e obras clássicas utilizadas como base conceitual nos 30 módulos da plataforma.

> **Regra de Direitos Autorais**: Obras com copyright são utilizadas **exclusivamente para consulta conceitual** (fora do Git). Nenhum PDF, trecho extenso, exercício ou figura de terceiros é reproduzido neste repositório. Todos os textos, analogias, quizzes e diagramas SVG são criações originais (CC BY 4.0).

---

## 1. Livros-Texto Clássicos (Consulta Conceitual / Copyright)

| Autor(es) | Título | Edição / Ano | Editora | Direitos | Capítulos / Temas Relevantes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TANENBAUM, A. S.; FEAMSTER, N.; WETHERALL, D. J. | *Computer Networks* / *Redes de Computadores* | 6ª ed., 2021 | Pearson | Copyright (consulta local) | Cap. 1 (Introdução/OSI/TCP-IP), Cap. 2 (Camada Física), Cap. 3–4 (Enlace/Ethernet/Wi-Fi), Cap. 5 (Rede/IP/Roteamento/QoS/SDN), Cap. 6 (Transporte), Cap. 7 (Aplicação), Cap. 8 (Segurança) |
| KUROSE, J. F.; ROSS, K. W. | *Computer Networking: A Top-Down Approach* / *Redes de Computadores e a Internet* | 8ª ed., 2020 | Pearson | Copyright (consulta local) | Cap. 1 (Internet), Cap. 2 (HTTP/DNS/SMTP), Cap. 3 (TCP/UDP), Cap. 4–5 (IP/NAT/OSPF/BGP/SDN), Cap. 6 (Ethernet/VLAN), Cap. 7 (Wi-Fi), Cap. 8 (Segurança/TLS/Firewall/IDS) |
| FOROUZAN, B. A.; FEGAN, S. C. | *TCP/IP Protocol Suite* / *Protocolo TCP/IP* | 3ª–4ª ed., 2010 | McGraw-Hill / AMGH | Copyright (consulta local) | Encapsulamento, IPv4/CIDR, ARP, ICMP, DHCP, NAT, TCP/UDP |
| COMER, D. E. | *Computer Networks and Internets* / *Redes de Computadores e Internet* | 6ª ed., 2015 | Pearson / Bookman | Copyright (consulta local) | Hardware de rede, comutação, roteamento, arquitetura da Internet |
| STALLINGS, W. | *Cryptography and Network Security* / *Criptografia e Segurança de Redes* | 7ª–8ª ed., 2017/2020 | Pearson | Copyright (consulta local) | Tríade CIA, criptografia simétrica/assimétrica, TLS, firewalls, IDS/IPS, VPN |

*(Nota de rigor: ISBNs variam entre impressões/traduções PT-BR e EN; quando citados em trabalhos externos, confira a ficha catalográfica do exemplar físico utilizado.)*

---

## 2. Especificações Abertas (IETF RFCs, IEEE, IANA e W3C)

| Especificação / Órgão | Título / Escopo | URL Oficial | Licença / Acesso |
| :--- | :--- | :--- | :--- |
| **RFC 791** (IETF) | Internet Protocol (IPv4) | https://www.rfc-editor.org/rfc/rfc791 | Acesso aberto (IETF Trust) |
| **RFC 792** (IETF) | Internet Control Message Protocol (ICMP) | https://www.rfc-editor.org/rfc/rfc792 | Acesso aberto (IETF Trust) |
| **RFC 826** (IETF) | Address Resolution Protocol (ARP) | https://www.rfc-editor.org/rfc/rfc826 | Acesso aberto (IETF Trust) |
| **RFC 768** (IETF) | User Datagram Protocol (UDP) | https://www.rfc-editor.org/rfc/rfc768 | Acesso aberto (IETF Trust) |
| **RFC 9293** (IETF) | Transmission Control Protocol (TCP) | https://www.rfc-editor.org/rfc/rfc9293 | Acesso aberto (IETF Trust) |
| **RFC 1034 / RFC 1035** (IETF) | Domain Names (DNS) | https://www.rfc-editor.org/rfc/rfc1035 | Acesso aberto (IETF Trust) |
| **RFC 1918** (IETF) | Address Allocation for Private Internets | https://www.rfc-editor.org/rfc/rfc1918 | Acesso aberto (IETF Trust) |
| **RFC 2131** (IETF) | Dynamic Host Configuration Protocol (DHCP) | https://www.rfc-editor.org/rfc/rfc2131 | Acesso aberto (IETF Trust) |
| **RFC 2328** (IETF) | OSPF Version 2 | https://www.rfc-editor.org/rfc/rfc2328 | Acesso aberto (IETF Trust) |
| **RFC 4251** (IETF) | Secure Shell (SSH) Protocol Architecture | https://www.rfc-editor.org/rfc/rfc4251 | Acesso aberto (IETF Trust) |
| **RFC 4271** (IETF) | A Border Gateway Protocol 4 (BGP-4) | https://www.rfc-editor.org/rfc/rfc4271 | Acesso aberto (IETF Trust) |
| **RFC 4632** (IETF) | Classless Inter-Domain Routing (CIDR) | https://www.rfc-editor.org/rfc/rfc4632 | Acesso aberto (IETF Trust) |
| **RFC 5321 / RFC 9051** (IETF) | SMTP e IMAPv4rev2 | https://www.rfc-editor.org/rfc/rfc5321 | Acesso aberto (IETF Trust) |
| **RFC 8200** (IETF) | Internet Protocol, Version 6 (IPv6) | https://www.rfc-editor.org/rfc/rfc8200 | Acesso aberto (IETF Trust) |
| **RFC 8446** (IETF) | The Transport Layer Security (TLS) Protocol Version 1.3 | https://www.rfc-editor.org/rfc/rfc8446 | Acesso aberto (IETF Trust) |
| **RFC 9110** (IETF) | HTTP Semantics | https://www.rfc-editor.org/rfc/rfc9110 | Acesso aberto (IETF Trust) |
| **IEEE 802.3 / 802.11 / 802.1Q** | Padrões Ethernet, Wi-Fi e VLAN Tagging | https://standards.ieee.org/ | Referência normativa |
| **W3C WCAG 2.2** | Web Content Accessibility Guidelines 2.2 (Nível AA) | https://www.w3.org/TR/WCAG22/ | W3C Document License |
| **MDN Web Docs** | Documentação aberta de HTTP, TLS e Web | https://developer.mozilla.org/ | CC BY-SA 2.5 (apenas consulta/link) |

---

## 3. Normas, Legislação e Pesquisas Brasileiras

| Órgão / Fonte | Documento | URL Oficial | Situação |
| :--- | :--- | :--- | :--- |
| **Brasil (Planalto)** | Lei nº 13.146/2015 — Lei Brasileira de Inclusão (LBI) | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm | Legislação pública |
| **Brasil (Planalto)** | Lei nº 13.709/2018 — Lei Geral de Proteção de Dados (LGPD) | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm | Legislação pública |
| **ABNT** | NBR 17060:2022 — Acessibilidade em aplicativos e sites | https://www.abnt.org.br/ | Norma técnica (referência) |
| **CERT.br / NIC.br** | Cartilha de Segurança para Internet | https://cartilha.cert.br/ | Conteúdo educacional aberto (referência/link) |
| **IBGE** | PNAD Contínua — Acesso à Internet (2023) | https://www.ibge.gov.br/ | Dados públicos |
| **BigDataCorp & Web para Todos** | Pesquisa de Acessibilidade de Sites Brasileiros | https://mwpt.com.br/ | Relatório público (referência) |
