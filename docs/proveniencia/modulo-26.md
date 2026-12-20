# Ficha de Proveniência — Módulo 26 (`m26-vpns-privacidade`)

- **Título**: M26 — VPNs e Privacidade na Internet
- **Status**: Rascunho completo — pendente revisão manual em leitor de tela e validação pedagógica
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 8 (IPsec e VPNs) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| STALLINGS, W.; BROWN, L. *Segurança de Computadores: Princípios e Práticas*, 4ª ed., Pearson, 2018. | Segurança na camada IP e VPNs | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF — *RFC 4301: Security Architecture for the Internet Protocol* (`datatracker.ietf.org`) | Arquitetura de tunelamento IPsec | Especificação técnica aberta (IETF Trust). |
| NIST — *SP 800-77 Rev. 1: Guide to IPsec VPNs* (`csrc.nist.gov`) | Boas práticas para VPNs corporativas e acesso remoto | Domínio público (governo dos EUA / NIST). |
| EFF — *Surveillance Self-Defense: Choosing the VPN That's Right for You* (`ssd.eff.org`) | Limites reais de privacidade e transferência de confiança em VPNs comerciais | CC BY 3.0 US (consultado conceitualmente, sem cópia textual). |
| WireGuard (`wireguard.com`) | Referência a protocolo moderno de tunelamento | Documentação pública de projeto de código aberto. |

---

## 2. O que é Original neste Módulo
- Explicação direta e acessível sobre tunelamento, cenários úteis em Wi-Fi público, mitos de privacidade e comparação entre VPN corporativa e comercial.
- Analogia didática original (estrada com carros de vidro transparente vs. túnel fechado e blindado).
- Diagrama SVG inline de tunelamento criptografado criado do zero, com alto contraste, rótulos explícitos e atributos `role="img"`, `<title>` e `<desc>`.
- Tabela comparativa entre VPN corporativa e comercial, glossário com 7 termos e quiz de 5 questões com feedback pedagógico.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Uma VPN cria um túnel criptografado (encapsulamento) usando protocolos como WireGuard, IPsec ou OpenVPN. | IETF RFC 4301; NIST SP 800-77 Rev. 1; WireGuard. |
| Em redes Wi-Fi públicas, a VPN protege o tráfego local contra espionagem na rede compartilhada, mas não substitui HTTPS de ponta a ponta nem impede malware/phishing. | EFF (*Choosing the VPN That's Right for You*); CERT.br. |
| Usar uma VPN comercial transfere a visibilidade dos destinos acessados do ISP local para o provedor de VPN, não garantindo anonimato total quando há login ou cookies. | EFF (*Choosing the VPN That's Right for You*). |
| VPNs corporativas existem para acesso autenticado a redes internas sob gestão da organização; VPNs comerciais focam proteção em redes não confiáveis e troca de IP público. | NIST SP 800-77 Rev. 1; EFF. |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Testar a leitura do diagrama SVG (`svg-m26-title` e `svg-m26-desc`) e da tabela comparativa em leitor de tela (NVDA ou VoiceOver).
- [ ] Conferir se deseja mencionar split tunneling (tunelamento dividido) em uma nota opcional futura.
