# Ficha de Proveniência — Módulo 24 (`m24-firewalls-proxies-defesa`)

- **Título**: M24 — Firewalls, Proxies e Defesa em Profundidade
- **Status**: Rascunho completo — pendente revisão manual em leitor de tela e validação pedagógica
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 8 (Firewalls e gateways de aplicação) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| STALLINGS, W.; BROWN, L. *Segurança de Computadores: Princípios e Práticas*, 4ª ed., Pearson, 2018. | Firewalls, proxies e defesa em camadas | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| NIST — *SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy* (`csrc.nist.gov`) | Filtro de pacotes, stateful inspection, proxies e política default-deny | Domínio público (governo dos EUA / NIST). |
| NIST — *SP 800-53 Rev. 5* (`csrc.nist.gov`) | Controles de proteção de fronteira (SC-7) e defesa em profundidade | Domínio público (governo dos EUA / NIST). |
| CERT.br — *Cartilha de Segurança para Internet* (`cartilha.cert.br/mecanismos/`) | Papel do firewall no cotidiano | Material público educacional do NIC.br. |

---

## 2. O que é Original neste Módulo
- Texto acessível em português brasileiro com frases diretas e explicações passo a passo.
- Analogias didáticas (portaria de condomínio, recepcionista fazendo ligações e castelo medieval em camadas).
- Diagrama SVG inline de Defesa em Profundidade criado do zero, com alto contraste e atributos `role="img"`, `<title>` e `<desc>`.
- Glossário com 7 termos e quiz de 5 questões com feedback pedagógico imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Filtros de pacotes stateless analisam cabeçalhos isoladamente; firewalls stateful acompanham a tabela de conexões ativas. | NIST SP 800-41 Rev. 1; Kurose & Ross (2020), Cap. 8. |
| A política padrão DROP (default-deny) bloqueia todo tráfego não explicitamente permitido e descarta pacotes sem resposta; REJECT retorna aviso de recusa. | NIST SP 800-41 Rev. 1, Seções 2 e 4. |
| Proxies diretos atuam do lado do cliente (controle, cache, logs); proxies reversos atuam na frente de servidores (ocultação, TLS, balanceamento). | NIST SP 800-41 Rev. 1; Stallings & Brown (2018). |
| Defesa em profundidade combina controles independentes em múltiplas camadas para que uma falha isolada não comprometa todo o sistema. | NIST SP 800-53 Rev. 5; Stallings & Brown (2018). |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Validar leitura do diagrama SVG (`svg-m24-title` e `svg-m24-desc`) em leitor de tela (NVDA ou VoiceOver).
- [ ] Avaliar se deseja acrescentar um breve exemplo de DMZ (zona desmilitarizada) em versões futuras.
