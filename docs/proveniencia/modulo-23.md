# Ficha de Proveniência — Módulo 23 (`m23-criptografia-tls-certificados`)

- **Título**: M23 — Criptografia, TLS e Certificados Digitais
- **Status**: Rascunho completo — pendente revisão manual em leitor de tela e validação pedagógica
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| STALLINGS, W. *Criptografia e Segurança de Redes: Princípios e Práticas*, 6ª ed., Pearson, 2015. | Criptografia simétrica, assimétrica, hash e PKI/X.509 | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 8 (Criptografia, CAs e TLS) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF — *RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3* (`datatracker.ietf.org`) | Handshake 1-RTT, sigilo futuro (PFS), remoção de cifras legadas | Especificação técnica aberta (IETF Trust). |
| IETF — *RFC 5280: Internet X.509 PKI Certificate Profile* (`datatracker.ietf.org`) | Estrutura de certificados digitais e cadeia de confiança | Especificação técnica aberta (IETF Trust). |
| NIST — *FIPS PUB 180-4: Secure Hash Standard* (`csrc.nist.gov`) | Propriedades e família SHA-256 | Domínio público (governo dos EUA / NIST). |
| Let's Encrypt (`letsencrypt.org/pt-br/how-it-works/`) | Conceito acessível de validação de domínio por CA | Documentação aberta (ISRG). |

---

## 2. O que é Original neste Módulo
- Explicações em frases curtas e vocabulário simples sobre simétrica, assimétrica, hash, TLS 1.3 e CAs.
- Analogias didáticas (cadeado com cópias idênticas da chave; caixa de correio com fenda; cartório digital).
- Diagrama SVG inline do handshake simplificado do TLS 1.3 criado do zero com rótulos textuais explícitos e atributos `role="img"`, `<title>` e `<desc>`.
- Glossário com 8 termos e quiz de 5 perguntas com feedback explicativo imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| A criptografia simétrica usa a mesma chave para cifrar e decifrar; a assimétrica usa par de chaves pública e privada. | Stallings (2015); Kurose & Ross (2020), Cap. 8. |
| Funções hash criptográficas são de mão única, exibem efeito avalanche e resistência a colisões; SHA-256 substitui MD5 e SHA-1 em usos seguros. | NIST FIPS 180-4; Stallings (2015). |
| O TLS 1.3 é especificado na RFC 8446, conclui o handshake em 1-RTT, exige sigilo futuro (Forward Secrecy) e criptografa o certificado do servidor. | IETF RFC 8446 (2018), Seções 1, 2 e 4. |
| Autoridades Certificadoras (CAs) validam o controle do domínio e assinam certificados X.509 verificados pelos navegadores. | IETF RFC 5280; Let's Encrypt. |
| O HTTPS protege a comunicação em trânsito até o domínio exibido, mas não garante que o dono do domínio seja honesto. | CERT.br; MDN Web Docs (*Transport Layer Security*). |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Conferir leitura do diagrama SVG (`svg-m23-title` e `svg-m23-desc`) em leitor de tela (NVDA ou VoiceOver).
- [ ] Verificar se deseja mencionar a mudança recente nos navegadores (ícone de "ajustes/informações do site" no lugar do cadeado tradicional no Chrome) na seção 4.
