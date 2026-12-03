# Prévias e modelos de sites

Modelos e prévias de sites para pequenas empresas.

- Endereço principal (Cloudflare Pages, publica sozinho a cada push): https://volneiaurelio-sites.pages.dev/
- Cópia no GitHub Pages: https://volneiaureliodev.github.io/previas/

## Estrutura

- `index.html`: página com os três modelos, para mostrar aos clientes
- `modelos/servicos/`: modelo **Ofício** (oficinas, comércio, serviços), com pedido de orçamento pelo WhatsApp
- `modelos/vitrine/`: modelo **Vitrine** (restaurantes, salões, pousadas), com cardápio, carrinho de pedidos e reservas pelo WhatsApp
- `clientes/<nome-da-empresa>/`: prévias feitas para cada empresa abordada

O terceiro modelo, **Saúde e Cuidado**, é o site real da Sheyla Aurélio: https://sheylaaurelio.netlify.app/

## Como criar uma prévia

1. Copie a pasta do modelo para `clientes/nome-da-empresa/`.
2. Edite só o bloco `CONFIG` no topo do `index.html`: nome, iniciais, cores, WhatsApp, serviços, horários, fotos e avaliações reais do Google.
3. Deixe `demo: true` na prévia. No site final, troque para `false`.
4. Faça o push. Em cerca de 1 minuto a prévia fica em `https://volneiaurelio-sites.pages.dev/clientes/nome-da-empresa/`.

## Construção visual

Os dois modelos seguem a construção de marca do designer do site da Sheyla:

- monograma das iniciais em dois tons sobrepostos (como o "SS" da marca)
- paleta tonal: profundo, médio e claro da mesma cor, mais um acento
- arco como moldura da imagem principal, cartões flutuando por cima
- título com personalidade e texto em Jost

## Publicação do site vendido

- **Netlify**: conta criada no e-mail do cliente, com o cliente.
- **Cloudflare Pages**: padrão para sites vendidos, grátis, sem selo e com uso comercial permitido; conta do cliente.
- **Netlify**: se o cliente não se importar com o selo "Powered by Netlify" do plano grátis.
- **Hostinger**: quando o cliente quer e-mail profissional ou tudo num lugar; contratada no nome dele.
- **Vercel**: só no plano Pro, porque o plano Hobby grátis não permite uso comercial.

Os sites são HTML estático, sem build: basta enviar a pasta.
