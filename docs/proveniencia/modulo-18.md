# Ficha de Proveniência — Módulo 18 (`m18-acesso-remoto-ssh`)

- **Título**: M18 — Acesso Remoto Seguro: SSH e Chaves
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 8 (Segurança em redes e criptografia de chave pública) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| STALLINGS, W. *Criptografia e Segurança de Redes*, 6ª ed., Pearson, 2015. | Autenticação assimétrica, integridade e SSH | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF RFC 4251 (SSH Architecture), RFC 4252 (SSH Authentication), RFC 4253 (SSH Transport Layer) | Arquitetura do SSH, chaves de host, criptografia e autenticação | Especificações técnicas abertas (IETF Trust). |
| IETF RFC 854 (Telnet) | Funcionamento histórico do Telnet sem criptografia | Especificação técnica aberta (IETF Trust). |
| OpenSSH Documentation (`openssh.com/manual.html`) | Práticas de `authorized_keys`, Ed25519 e `PasswordAuthentication` | Documentação pública de software livre (BSD License). |

---

## 2. O que é Original neste Módulo
- Texto explicativo em linguagem simples e acessível em português brasileiro, estruturado em frases curtas.
- Analogias didáticas (gritar a senha do cofre na praça para Telnet; cadeado aberto para chave pública e chave física para chave privada).
- Diagrama SVG inline (`svg-m18`) criado do zero comparando visualmente Telnet (porta 23 em texto puro) e SSH (porta 22 em túnel criptografado), com alto contraste e rótulos textuais explícitos.
- Glossário de 8 termos e Quiz interativo de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O Telnet opera na porta TCP 23 e transmite credenciais e comandos em texto puro. | RFC 854; IANA Port Registry. |
| O SSH (RFC 4251) opera por padrão na porta TCP 22, garantindo confidencialidade, integridade e autenticação do servidor via host key. | RFC 4251 e RFC 4253; IANA Port Registry. |
| Na autenticação por chaves (RFC 4252), a chave pública fica no servidor (`authorized_keys`) e a chave privada permanece no cliente sem trafegar pela rede. | RFC 4252; OpenSSH `sshd(8)` / `ssh-keygen(1)`. |

---

## 4. Pendências para Revisão Manual
- [ ] Validar a leitura em voz alta do diagrama `svg-m18` em leitor de tela (NVDA/VoiceOver).
- [ ] Conferir contraste de texto vermelho escuro (`#990000`) sobre fundo claro no SVG em modo alto contraste.
