# Ficha de Proveniência — Módulo 29 (`m29-nuvem-cdns-containers`)

- **Título**: M29 — Computação em Nuvem, CDNs e Containers na Rede
- **Status**: Rascunho completo (Batch 6) — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| NIST SP 800-145 — *The NIST Definition of Cloud Computing* | Definição formal de computação em nuvem e modelos SaaS, PaaS e IaaS | Publicação governamental de domínio público (EUA). |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 2 (CDNs e distribuição de vídeo) e Cap. 6 (Redes de data center) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Arquitetura de CDNs e virtualização | Copyright — uso restrito a consulta conceitual. |
| Open Container Initiative (`opencontainers.org`) e Kubernetes Docs (`kubernetes.io`) | Conceitos introdutórios de containers, compartilhamento de kernel e orquestração | Documentação aberta (Apache 2.0 / CC BY 4.0). |

---

## 2. O que é Original neste Módulo
- Explicação introdutória em linguagem clara e acessível para iniciantes sobre nuvem, CDNs, virtualização e containers.
- Analogias originais (rede elétrica para nuvem, padarias de bairro para CDN, prédio de apartamentos para VMs, containers de navio para containers de software).
- Diagrama SVG inline (`viewBox="0 0 800 280"`) criado do zero comparando rota longa sem CDN versus entrega próxima via servidor de borda CDN, com alto contraste e rótulos explícitos.
- Glossário de 7 termos e quiz de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Computação em nuvem consiste em recursos computacionais sob demanda entregues pela rede nos modelos SaaS, PaaS e IaaS. | NIST SP 800-145. |
| CDNs replicam conteúdo em servidores de borda próximos aos usuários para reduzir latência e congestionamento no servidor de origem. | Kurose & Ross (2020), Cap. 2; Tanenbaum & Feamster (2021). |
| Máquinas Virtuais usam um hipervisor e executam sistemas operacionais completos e isolados. | Documentação técnica padrão de virtualização; Tanenbaum & Feamster (2021). |
| Containers compartilham o kernel do sistema operacional hospedeiro, empacotando a aplicação e suas dependências com menor sobrecarga. | Open Container Initiative (OCI) e Kubernetes Docs (*Overview*). |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Testar a leitura do diagrama SVG (`svg-m29-title` e `svg-m29-desc`) em leitor de tela (NVDA ou VoiceOver).
- [ ] Verificar se os valores ilustrativos de latência (`~180 ms` vs. `~15 ms`) no diagrama devem trazer nota explícita de que são exemplos típicos.
- [ ] Revisar contraste visual do diagrama nos temas claro e escuro da plataforma.
