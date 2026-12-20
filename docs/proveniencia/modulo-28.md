# Ficha de Proveniência — Módulo 28 (`m28-seguranca-domestica-wifi`)

- **Título**: M28 — Segurança em Redes Domésticas e Wi-Fi Público
- **Status**: Rascunho completo (Batch 6) — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| CERT.br / NIC.br — *Cartilha de Segurança para Internet* e fascículos temáticos (`cartilha.cert.br`) | Segurança em redes domésticas, roteadores, autenticação em duas etapas e redes públicas | Material educativo público do NIC.br; consultado como referência conceitual sem cópia literal. |
| Wi-Fi Alliance — *WPA3 Security* (`wi-fi.org/discover-wi-fi/security`) | Criptografia WPA2/WPA3 em redes sem fio | Documentação pública de especificação. |
| NIST SP 800-63B — *Digital Identity Guidelines* | Boas práticas de autenticação em dois fatores (2FA) e limitações do SMS | Publicação governamental de domínio público (EUA). |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Segurança em redes sem fio 802.11 | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |

---

## 2. O que é Original neste Módulo
- Texto educativo em linguagem acessível, frases curtas e listas práticas de verificação.
- Analogias originais (fechadura de fábrica para senha padrão do roteador; chave + código para 2FA).
- Diagrama SVG inline (`viewBox="0 0 800 280"`) criado do zero mostrando o roteador doméstico separando a Rede Principal da Rede de Convidados com barreira de isolamento textual e visual.
- Glossário de 7 termos e quiz de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Trocar a senha padrão de administração do roteador, atualizar o firmware e usar WPA2/WPA3 são medidas essenciais de proteção residencial. | CERT.br (*Fascículo Redes*) e CISA (*Home Network Security*). |
| A rede de convidados isola visitantes e aparelhos IoT da rede local principal. | CERT.br (*Segurança de Redes Domésticas*). |
| Aplicativos autenticadores e chaves FIDO2/Passkeys oferecem maior resistência a ataques do que SMS (vulnerável a SIM swap). | NIST SP 800-63B. |
| Redes Wi-Fi públicas podem sofrer ataques de ponto de acesso falso (*Evil Twin*); tarefas sensíveis devem priorizar dados móveis ou conexão cifrada (HTTPS/VPN). | CERT.br (*Cartilha de Segurança para Internet*). |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Conferir leitura em voz alta no leitor de tela (NVDA ou VoiceOver) do diagrama SVG (`svg-m28-title` e `svg-m28-desc`).
- [ ] Avaliar se deseja incluir um breve roteiro visual de como ativar 2FA na conta `gov.br`.
- [ ] Conferir contraste dos elementos gráficos no tema de alto contraste da plataforma.
