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

## Logo do cliente em 3D

- Coloque o arquivo da logo na pasta do cliente e escreva o nome em `logo` no CONFIG (ex.: `logo: "logo.svg"`).
- **SVG:** a logo vira peça de vidro 3D nas cores dela.
- **PNG/JPG:** a logo aparece sobre uma placa de vidro 3D. Para virar peça 3D, converta antes:
  `python3 ferramentas/logo_para_svg.py logo.png logo.svg` (precisa de `pip install potracer pillow numpy`).
  Funciona bem em logos simples, de poucas cores. Com degradê ou foto, fique com a placa.
- `logo3d` (opcional) usa um arquivo só para o 3D, mantendo outra versão no cabeçalho.
- Sem logo, o 3D usa as iniciais. Se o aparelho não tiver 3D, aparece a versão plana.
