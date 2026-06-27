# Anotações do Portfólio

## Funcionalidades e Interações
1. **Hero**: mova o mouse para ver o spotlight + partículas + título shimmer
2. **About**: grid assimétrico com cards que reagem ao hover
3. **Projects**: passe o mouse sobre os cards para ver o tilt 3D + spotlight border
4. **Timeline**: dots pulsando com glow vermelho
5. **Header/Footer**: blur acentuado e glow nos links sociais

> [!NOTE]
> **Para produção**: `npm run preview` (serve o build `dist/`).

## Performance
- **CSS**: 99.43 kB (18.53 kB gzip)
- **JS principal**: 694 kB (227 kB gzip) — inclui React, Framer Motion, shadcn/ui
- **Partículas**: 122 kB em chunk separado, lazy-loaded apenas quando Hero é renderizado
- **Fontes**: ~200 kB totais, carregadas em paralelo (woff2 prioritário)

## Próximos passos
1. **Code-splitting do chunk principal** (Vite avisou que >500kb) — separar recharts e componentes pesados em chunks próprios
2. **prefers-reduced-motion**: desabilitar partículas/tilt/shimmer para usuários com essa preferência (atualmente respeita apenas o fpsLimit das partículas)
3. **npm run dev + testar manualmente no Firefox/Safari** (o `@property --angle` do CSS tem suporte limitado em Safari < 16.4)
4. **Lighthouse**: validar Accessibility 100 e Performance >85
