# Double D Creator — Portfólio

Portfólio online (dark, moderno) feito em **React + Vite + Tailwind**, mostrando projetos de
**código**, **design** e, em breve, **edição de vídeo**.

## Rodar localmente

```bash
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:5173
```

## Gerar versão final (para publicar)

```bash
npm run build    # gera a pasta dist/
npm run preview  # testa a build localmente
```

## Como editar

| O que mudar | Onde |
|---|---|
| Nome, contato, redes sociais (e-mail, WhatsApp, Instagram, GitHub, YouTube) | `src/config.js` |
| Lista de projetos (código, design, vídeo), textos e tags | `src/data/projects.js` |
| Imagens dos projetos | `public/assets/code`, `public/assets/design`, `public/assets/brand` |
| Cores / tema | `tailwind.config.js` |

> Em `src/config.js`, deixe um campo como `''` (vazio) para esconder aquele link de contato.
> Já preenchi WhatsApp/Instagram/GitHub/YouTube vazios — é só colocar seus dados que aparecem sozinhos.

## Adicionar os vídeos depois

Os vídeos originais (`.aep`/`.mov`) são grandes demais para a web. Quando quiser publicá-los:

1. Exporte em **MP4 (H.264)** comprimido, ou suba no **YouTube/Vimeo**.
2. Edite `videoProjects` em `src/data/projects.js` para apontar pro vídeo/embed.

## Publicar (grátis)

- **Vercel / Netlify**: conecte o repositório ou arraste a pasta `dist/` no site deles.
- **GitHub Pages**: suba o conteúdo de `dist/` no branch de pages.

O `base: './'` no `vite.config.js` já deixa o site funcionando em qualquer um desses hosts.

## Screenshots dos projetos

As imagens dos sites em `public/assets/code/` foram capturadas automaticamente.
Para atualizar uma, basta substituir o arquivo `.png` correspondente mantendo o mesmo nome.
"# portifolio-doubled" 
