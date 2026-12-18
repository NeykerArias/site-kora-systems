# KORA Systems

Site multipáginas fictício da KORA Systems, estúdio de software e IA para empresas, criado pela ARIAS Tecnologia seguindo o Prompt Mestre.

## Stack
- Astro
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis para scroll suave
- CSS 3D para o anel de imagens e canvas 2D para o globo
- Imagens próprias geradas no Canva Pro

## Estrutura
```text
src/
  pages/       index, servicos, sobre, contato
  layouts/     layout global, header, mega-menu e rodapé
  components/  seções reutilizáveis
  scripts/     cursor, anel 3D, scroll, acordeões, globo
  styles/      sistema visual global
public/images/ imagens próprias do Canva Pro
```

## Executar
```bash
npm install
npm run dev
```

## Publicação
```bash
npm run build
```
Projeto pronto para Vercel com framework Astro.
