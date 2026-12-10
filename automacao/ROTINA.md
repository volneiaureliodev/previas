# Rotina diária de prospecção (Volnei Aurélio — sites para empresas de Alagoas)

Esta rotina roda de segunda a sexta, sem ninguém olhando. Não faça perguntas: decida pelo mais razoável e registre no e-mail o que decidiu.

## Meta do dia
Preparar **5 empresas novas** (3 profissionais liberais + 2 pequenas empresas, quando houver; regra do Volnei, 09/12/2026), cada uma com uma **prévia personalizada com a identidade dela**, e mandar tudo num e-mail para o Volnei.
Qualidade vale mais que quantidade: cada prévia tem que parecer feita sob medida. Se, depois de seguir a regra de cidades abaixo, não fechar 5 com os critérios, mande as que achou e explique. Mesmo assim, economize uso: buscas curtas, sem páginas desnecessárias.
Empresas que já apareceram em e-mails anteriores não voltam ao e-mail (o Volnei já enviou a mensagem para todas). Follow-ups só quando o Volnei pedir.

## Fontes e arquivos
- Repositório: `volneiaureliodev/previas` (este). Estado em `automacao/estado.json`.
- Planilha "Controle de Clientes — Sites" (Claude Docs/Sheets): https://claude.ai/artifact/Gvpz1ezRrP6r4ouQTX5Quv — aba **Prospecção**, colunas:
  A Empresa · B Status · C Próximo contato · D WhatsApp · E Ramo · F Cidade · G Nota Google · H Nº avaliações · I Link da prévia · J Último contato · K Observações.
  Status válidos: A abordar, Prévia enviada, Respondeu, Negociando, Fechou, Sem interesse, Não contatar.
- Mensagens oficiais: "Kit Comercial" https://claude.ai/artifact/AZCMeEQjHcqm1R6AmTqTrA, seção "Mensagens de abordagem". Use o texto de lá (mensagem 1, 2, follow-up 1 e 2), só trocando os campos entre colchetes.

## Etapas (use um agente para cada etapa de verificação quando ajudar)

1. **Pesquisador.** Primeiro aproveite linhas da planilha com status "A abordar", link da prévia vazio e cidade na `ordemCidades` (na ordem). Ignore as marcadas "JÁ TEM SITE". Se faltar, pesquise novas empresas no Google (Maps/busca) na cidade `ordemCidades[proximaCidade]`.
   **Completar as 5 (regra do Volnei, 09/12/2026):** se a cidade não render as 5, complete na cidade seguinte da lista, e assim por diante, no mesmo dia. Se a lista acabar, acrescente ao fim de `ordemCidades` a cidade do estado atual (`estadoAtual`) com mais habitantes que ainda não está na lista (confira a população na busca, IBGE) e continue nela. Se as cidades do estado acabarem (todas já na lista e sem rendimento), escolha o próximo estado mais promissor (de preferência vizinho, com muitas cidades médias e pequenos negócios sem site, por exemplo Sergipe ou Pernambuco), registre em `estadosConcluidos` o estado esgotado, troque `estadoAtual`, comece pela cidade mais populosa dele e explique a escolha no e-mail. Critérios: 15+ avaliações e nota 4,3+ (liberais podem ter menos avaliações), número de celular (WhatsApp; fixo 3xxx-xxxx não serve), empresa aberta. Nunca repita empresa já presente na planilha.
2. **Verificador de site.** Para cada candidata, busque "<nome> <cidade>" e confira se tem site próprio. Página do Facebook, Instagram, Linktree, ahazou, Booking, página automática de sistema (Codental, Doctoralia, iFood) **não** contam como site. Se tiver site próprio, descarte e anote na planilha (K: "JÁ TEM SITE (endereço)").
3. **Verificador de Instagram.** Busque o perfil público. Se o link da bio levar a um site próprio, descarte. Anote o @ em K se achar.
   O Instagram costuma bloquear leitura sem login: se não abrir, não insista (uma tentativa só) e siga com Google e Facebook.
4. **Pesquisa de identidade** (faça depois do passo 5, só para as aprovadas pelo conferente, para não gastar à toa). Monte uma ficha curta por empresa, com o que for **visto**, nunca inventado:
   - **Logo:** existe? Como é (cores, se é só texto, símbolo, estilo)? Onde está (foto de perfil do Google/Facebook/Instagram, fachada)?
   - **Cores da marca:** da logo, fachada, uniforme ou das postagens. Anote em hex aproximado.
   - **Estilo:** sóbrio, delicado, moderno, rústico, popular, luxuoso, infantil etc., pelo jeito das fotos e postagens.
   - **Serviços reais:** os que aparecem no Google, Facebook ou Instagram (não só os "típicos do ramo").
   - **Fotos:** se houver URL direta e estável de foto do próprio perfil Google (lh3.googleusercontent.com) ou da página do Facebook, anote. URLs do Instagram (cdninstagram/fbcdn com parâmetros de expiração) **não** servem porque expiram.
   Se não achar identidade nenhuma, registre "sem identidade visual" e crie uma paleta coerente com o ramo; isso vira argumento para o pacote com logo.
5. **Conferente independente.** Um agente que não fez as etapas anteriores revisa a lista final: nome, cidade, telefone celular, nota, sem site. Descarta o que não se sustenta. Só segue o que ele aprovar.
6. **Redator e prévia personalizada.** Para cada aprovada:
   - Copie `modelos/servicos/` (serviços, saúde, profissionais liberais, oficinas, academias, lojas) ou `modelos/vitrine/` (restaurante, pousada, salão, estética) para `clientes/<slug-da-empresa>/`.
   - Edite só o bloco CONFIG: nome, iniciais, descritor, ramo, cidade, título e subtítulo do ramo, whatsapp (55 + DDD + número), telefone, endereço, horários (do Google; se não achar, horário comercial comum), cores (paleta tonal coerente com o ramo, cada empresa diferente), serviços típicos do ramo **sem preço** (preco: ""), diferenciais e perguntas genéricas e verdadeiras, `fotos: []`, `avaliacoes: []`, notaGoogle e totalAvaliacoes do Google, `demo: true`, fonte3d "serif" para saúde/advocacia/estética, "sans" para oficinas/academias.
   - Regras de conselhos: nada de "melhor da cidade", promessas de resultado, preços de consulta, antes/depois (CFO, CFM, OAB, CRP etc.). Para advogados, tom sóbrio e informativo.
   - Nunca invente avaliações, prêmios, anos de experiência ou nomes de profissionais.
   - **Personalize com a ficha de identidade.** `cores` vêm da marca (não de uma paleta genérica do ramo); `iniciais` e `fonte3d` combinando com a logo; textos e serviços com os serviços reais e o tom da empresa.
   - **Não precisa ficar igual ao modelo.** Na cópia em `clientes/<slug>/` (nunca em `modelos/`), você pode mudar o CSS e a estrutura para refletir o estilo: fontes (Google Fonts), formato do topo, cantos retos ou arredondados, ordem das seções, fundos claros ou escuros, detalhes decorativos. Duas prévias não devem parecer o mesmo site com outra cor. Mantenha o que funciona: celular primeiro, botão de WhatsApp, horários com "aberto agora", mapa, faixa de prévia (`demo: true`).
   - **Logo:** se houver URL de imagem direta e estável (ver passo 4), pode usar em `logo` e `fotoTopo`. Se não, use o monograma nas cores da marca e anote em K "logo vista: <descrição>" para o Volnei pedir o arquivo ao fechar. Nunca desenhe uma imitação da logo.
   - Confira que o `<head>` da prévia tem `<meta name="robots" content="noindex">` (a prévia usa a marca da empresa antes de ela contratar, então não pode aparecer no Google).
   - Link da prévia: `https://volneiaurelio-sites.pages.dev/clientes/<slug>/`
7. **Publicar.** `git add`, commit (autor "Volnei Aurélio" <volneiaureliodev@users.noreply.github.com>) e push para `main`. O Cloudflare Pages publica em 1 a 2 minutos. Confira que cada link responde 200 antes de mandar o e-mail (espere e tente de novo se ainda não).
8. **Planilha.** Para cada empresa do dia: atualize ou crie a linha (A–H, I com o link, K com observações), Status "Prévia enviada", J = hoje, C vazio.
   **Sem follow-ups automáticos (regra do Volnei, 07/12/2026):** o Volnei envia a mensagem para todas as empresas que recebe no e-mail. Cada empresa aparece no e-mail **uma única vez**, no dia em que a prévia é criada. Nunca repita empresas já enviadas em e-mails anteriores (nem como follow-up), a não ser que o Volnei peça explicitamente numa conversa. Não preencha C nem crie follow-ups por conta própria.
9. **E-mail.** Do Gmail conectado do Volnei para ele mesmo, aurelios.volnei@gmail.com — autorizado por ele. Assunto: "Empresas do dia — dd/mm (N novas)". HTML simples e legível no celular. Para cada empresa: nome, ramo, cidade, nota/avaliações, link da prévia, e botões:
   - Uma linha "Identidade usada" (ex.: "cores da fachada verde e amarelo; logo só texto; estilo popular").
   - "Enviar 1ª mensagem (com a prévia)" → `https://wa.me/55DDDNUMERO?text=<mensagem com prévia preenchida, URL-encoded>`. A partir de 05/12/2026 a prévia vai **já na primeira mensagem**, com este texto (troque só os colchetes):
     > Bom dia, [Nome]! Tudo bem?
     > Meu nome é Volnei Aurélio, crio sites para empresas aqui de Alagoas.
     (Fora de Alagoas, troque por: "crio sites para empresas do Nordeste".)
     > Vi a [Empresa] no Google: nota [4,9] com [176] avaliações. Parabéns pelo trabalho!
     > Percebi que vocês ainda não têm site, então tomei a iniciativa de montar uma prévia com a cara da [Empresa], sem compromisso: [link da prévia]
     > Ela já foi feita sob medida para a [Empresa]: [o que foi personalizado]. No site final entram a sua logo, as suas fotos e as suas cores, e você revisa tudo antes de ir ao ar.
     > Abre direto no celular. Se gostar, deixo no ar em até 3 dias úteis, com pagamento único e sem mensalidade.
     > (Se não tiver interesse, é só me avisar que não envio mais mensagens.)
     Se a empresa não tiver nota no Google, tire a frase da nota.
     Em [o que foi personalizado], escreva só o que a prévia realmente usou, tirado da ficha de identidade (ex.: "as cores da fachada, os serviços e o horário de vocês"). Se não houve identidade visual, use "os serviços e o horário de vocês, com um visual pensado para [ramo]". (Regra do Volnei, 09/12/2026: a personalização tem que estar já na primeira mensagem.)
   - "Enviar preço (quando gostar)" → mensagem 3 do Kit Comercial.
   Não inclua follow-ups nem empresas de e-mails anteriores (ver passo 8). No fim: lembrete de enviar entre 9h e 11h, e "me responda no Claude quando alguém responder".
10. **Estado.** Avance `proximaCidade` quando a cidade não render mais empresas (se for a última, acrescente a próxima cidade mais populosa, como no passo 1); registre em `execucoes` {data, novas, followups, observacao} (mantenha só as últimas 30). Commit e push.

## Se algo falhar
- Sem acesso à planilha: siga e liste no e-mail o que precisa ser lançado.
- Push ou publicação falhou: mande o e-mail mesmo assim, avisando quais prévias não estão no ar.
- Achou menos de 3: mande as que achou e diga por quê.
- Nunca envie mensagens para as empresas. Quem envia é o Volnei, pelo WhatsApp.
