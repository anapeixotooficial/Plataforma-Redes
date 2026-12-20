# Ficha de Proveniência — Módulo 15 (`m15-http-https-web`)

- **Título**: M15 — HTTP, HTTPS e Como o Navegador Carrega Sites
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 2 (A Web e o HTTP: requisições, respostas, métodos e códigos) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 7 (World Wide Web, HTTP e HTTPS/TLS) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF — RFC 9110 (*HTTP Semantics*, 2022) | Modelo requisição/resposta, métodos GET/POST e códigos 200/301/404/500 | Especificação técnica aberta (IETF Trust). |
| IETF — RFC 8446 (*TLS Protocol Version 1.3*, 2018) | Propriedades de criptografia, integridade e autenticidade no HTTPS | Especificação técnica aberta (IETF Trust). |
| MDN Web Docs (`developer.mozilla.org`) | Referência complementar em português sobre HTTP | CC BY-SA 2.5 (citado apenas como referência externa; texto 100% original). |

---

## 2. O que é Original neste Módulo
- Texto explicativo original em português acessível com analogia da lanchonete (pedido/bandeja) e resumo por famílias de códigos.
- Diagrama SVG inline (`svg-m15-title` / `svg-m15-desc`) contrastando HTTP em texto aberto (tracejado) e túnel criptografado HTTPS/TLS (sólido) com alto contraste e rótulos textuais.
- Glossário com 7 termos e Quiz interativo com 5 questões originais e feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| HTTP segue o modelo cliente-servidor de requisição e resposta; GET solicita leitura e POST envia dados para processamento. | IETF RFC 9110, Seções 3 e 9. |
| Códigos de status: 200 (OK), 301 (Moved Permanently), 404 (Not Found) e 500 (Internal Server Error). | IETF RFC 9110, Seção 15. |
| HTTPS executa HTTP sobre TLS (porta padrão 443), garantindo confidencialidade, integridade e autenticação via certificado digital. | IETF RFC 9110; IETF RFC 8446. |

---

## 4. Pendências para Revisão Manual
- [ ] Conferir leitura do SVG (`svg-m15-title` e `svg-m15-desc`) em leitor de tela (NVDA/VoiceOver).
- [ ] Verificar espaçamento das setas e rótulos do diagrama em telas estreitas.
