# Rotina diária de prospecção (Volnei Aurélio — sites para empresas de Alagoas)

Esta rotina roda de segunda a sexta, sem ninguém olhando. Não faça perguntas: decida pelo mais razoável e registre no e-mail o que decidiu.

## Meta do dia
Preparar **5 empresas novas** (3 profissionais liberais + 2 pequenas empresas, quando houver) e os **follow-ups do dia**, e mandar tudo num e-mail para o Volnei.
Economize uso: buscas curtas, sem páginas desnecessárias.

## Fontes e arquivos
- Repositório: `volneiaureliodev/previas` (este). Estado em `automacao/estado.json`.
- Planilha "Controle de Clientes — Sites" (Claude Docs/Sheets): https://claude.ai/artifact/Gvpz1ezRrP6r4ouQTX5Quv — aba **Prospecção**, colunas:
  A Empresa · B Status · C Próximo contato · D WhatsApp · E Ramo · F Cidade · G Nota Google · H Nº avaliações · I Link da prévia · J Último contato · K Observações.
  Status válidos: A abordar, Prévia enviada, Respondeu, Negociando, Fechou, Sem interesse, Não contatar.
- Mensagens oficiais: "Kit Comercial" https://claude.ai/artifact/AZCMeEQjHcqm1R6AmTqTrA, seção "Mensagens de abordagem". Use o texto de lá (mensagem 1, 2, follow-up 1 e 2), só trocando os campos entre colchetes.

## Etapas (use um agente para cada etapa de verificação quando ajudar)

1. **Pesquisador.** Primeiro aproveite linhas da planilha com status "A abordar", link da prévia vazio e cidade na `ordemCidades` (na ordem). Ignore as marcadas "JÁ TEM SITE". Se faltar, pesquise novas empresas no Google (Maps/busca) na cidade `ordemCidades[proximaCidade]` e, se precisar, na seguinte. Critérios: 15+ avaliações e nota 4,3+ (liberais podem ter menos avaliações), número de celular (WhatsApp; fixo 3xxx-xxxx não serve), empresa aberta. Nunca repita empresa já presente na planilha.
2. **Verificador de site.** Para cada candidata, busque "<nome> <cidade>" e confira se tem site próprio. Página do Facebook, Instagram, Linktree, ahazou, Booking, página automática de sistema (Codental, Doctoralia, iFood) **não** contam como site. Se tiver site próprio, descarte e anote na planilha (K: "JÁ TEM SITE (endereço)").
3. **Verificador de Instagram.** Busque o perfil público. Se o link da bio levar a um site próprio, descarte. Anote o @ em K se achar.
4. **Conferente independente.** Um agente que não fez as etapas anteriores revisa a lista final: nome, cidade, telefone celular, nota, sem site. Descarta o que não se sustenta. Só segue o que ele aprovar.
5. **Redator e prévia.** Para cada aprovada:
   - Copie `modelos/servicos/` (serviços, saúde, profissionais liberais, oficinas, academias, lojas) ou `modelos/vitrine/` (restaurante, pousada, salão, estética) para `clientes/<slug-da-empresa>/`.
   - Edite só o bloco CONFIG: nome, iniciais, descritor, ramo, cidade, título e subtítulo do ramo, whatsapp (55 + DDD + número), telefone, endereço, horários (do Google; se não achar, horário comercial comum), cores (paleta tonal coerente com o ramo, cada empresa diferente), serviços típicos do ramo **sem preço** (preco: ""), diferenciais e perguntas genéricas e verdadeiras, `fotos: []`, `avaliacoes: []`, notaGoogle e totalAvaliacoes do Google, `demo: true`, fonte3d "serif" para saúde/advocacia/estética, "sans" para oficinas/academias.
   - Regras de conselhos: nada de "melhor da cidade", promessas de resultado, preços de consulta, antes/depois (CFO, CFM, OAB, CRP etc.). Para advogados, tom sóbrio e informativo.
   - Nunca invente avaliações, prêmios, anos de experiência ou nomes de profissionais.
   - Link da prévia: `https://volneiaurelio-sites.pages.dev/clientes/<slug>/`
6. **Publicar.** `git add`, commit (autor "Volnei Aurélio" <volneiaureliodev@users.noreply.github.com>) e push para `main`. O Cloudflare Pages publica em 1 a 2 minutos. Confira que cada link responde 200 antes de mandar o e-mail (espere e tente de novo se ainda não).
7. **Planilha.** Para cada empresa do dia: atualize ou crie a linha (A–H, I com o link, K com observações), Status "Prévia enviada", J = hoje, C = hoje + 2 dias úteis.
   **Follow-ups:** linhas com Status "Prévia enviada" e C ≤ hoje: se J foi há ~2 dias, follow-up 1 (C = hoje + 3 dias úteis); se já teve follow-up 1, follow-up 2 e depois C vazio. Registre em K ("FU1 em dd/mm").
8. **E-mail.** Do Gmail conectado (aureliosvolnei@gmail.com) para o e-mail de trabalho do Volnei, volneiaurelio.dev@gmail.com — autorizado por ele. Assunto: "Empresas do dia — dd/mm (N novas, M follow-ups)". HTML simples e legível no celular. Para cada empresa: nome, ramo, cidade, nota/avaliações, link da prévia, e botões:
   - "Enviar 1ª mensagem" → `https://wa.me/55DDDNUMERO?text=<mensagem 1 preenchida, URL-encoded>`
   - "Enviar prévia (quando responder)" → mesma coisa com a mensagem 2 preenchida (com o link da prévia).
   Depois os follow-ups com o botão da mensagem certa. No fim: lembrete de enviar entre 9h e 11h, e "me responda no Claude quando alguém responder".
9. **Estado.** Avance `proximaCidade` (volta ao 0 no fim) quando a cidade não render mais empresas; registre em `execucoes` {data, novas, followups, observacao} (mantenha só as últimas 30). Commit e push.

## Se algo falhar
- Sem acesso à planilha: siga e liste no e-mail o que precisa ser lançado.
- Push ou publicação falhou: mande o e-mail mesmo assim, avisando quais prévias não estão no ar.
- Achou menos de 5: mande as que achou e diga por quê.
- Nunca envie mensagens para as empresas. Quem envia é o Volnei, pelo WhatsApp.
