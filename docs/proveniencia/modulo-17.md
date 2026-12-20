# Ficha de Proveniência — Módulo 17 (`m17-email-smtp-imap-pop3`)

- **Título**: M17 — E-mail na Rede: SMTP, IMAP e POP3
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 2 (Correio eletrônico: SMTP, IMAP e POP3) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 7 (Arquitetura de e-mail na camada de aplicação) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF RFC 5321 (SMTP), RFC 6409 (Submissão na porta 587), RFC 9051 (IMAP4rev2), RFC 1939 (POP3) | Fluxo de envio, submissão, leitura sincronizada e download local | Especificações técnicas abertas (IETF Trust). |
| IETF RFC 7208 (SPF), RFC 6376 (DKIM), RFC 7489 (DMARC) | Autenticação de remetentes e combate a spoofing/phishing | Especificações técnicas abertas (IETF Trust). |
| IANA Port Registry (`iana.org`) | Portas padrão 25, 465, 587, 993 e 995 | Dados públicos de registro técnico. |

---

## 2. O que é Original neste Módulo
- Texto explicativo em linguagem simples e acessível em português brasileiro, pensado para iniciantes e leitores com dislexia.
- Analogias didáticas (agência/caminhão dos Correios para SMTP; caderno compartilhado na nuvem vs. gaveta de casa para IMAP/POP3; selo de cera criptográfico para DKIM).
- Diagrama SVG inline (`svg-m17`) criado do zero mostrando o fluxo Remetente -> Servidor SMTP -> DNS MX -> Servidor Destino -> Leitura IMAP/POP3, com alto contraste e rótulos textuais explícitos.
- Glossário de 8 termos e Quiz interativo de 5 questões com feedback explicativo imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O SMTP (RFC 5321) realiza a transferência de e-mails usando registros DNS MX para localizar o servidor de destino. | RFC 5321, seções 2 e 5. |
| Portas padrão seguras: 587/465 para submissão SMTP, 25 entre servidores, 993 para IMAPS e 995 para POP3S. | IANA Service Name and Port Number Registry; RFC 6409; RFC 8314. |
| O IMAP (RFC 9051) mantém mensagens e pastas sincronizadas no servidor; o POP3 (RFC 1939) foca no download local. | RFC 9051 e RFC 1939; Kurose & Ross (2020), Cap. 2. |
| SPF valida IPs autorizados no DNS, DKIM assina criptograficamente a mensagem e DMARC define a política (`none`, `quarantine`, `reject`). | RFC 7208 (SPF), RFC 6376 (DKIM) e RFC 7489 (DMARC). |

---

## 4. Pendências para Revisão Manual
- [ ] Validar a leitura em voz alta do diagrama `svg-m17` em leitor de tela (NVDA/VoiceOver).
- [ ] Confirmar na navegação por teclado que todas as seções (`#section-1` a `#section-4`), glossário e quiz respeitam contraste WCAG 2.2 AA.
