# Projekt — Inteligência que move projetos

Site institucional da **Projekt**, consultoria especializada em gestão de projetos de tecnologia, transformação digital, inovação e inteligência artificial. Sediada em Curitiba, PR, com atuação remota em todo o Brasil.

🌐 **[projekt.com.br](https://projekt.com.br)**

---

## Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| **HTML5 semântico** | Estrutura e acessibilidade (ARIA, roles, landmark elements) |
| **CSS3** | Estilização completa com Custom Properties, Grid, Flexbox, `clamp()` para tipografia responsiva, `backdrop-filter` para glassmorphism, `@keyframes` para animações |
| **JavaScript (ES6+)** | Canvas API (rede de partículas interativa no hero), Intersection Observer API (scroll reveal + contador animado), eventos de navegação e formulário |
| **SVG inline** | Logomarca (ícone circuit-P + hexágono), ilustração de rede de projetos no hero, ícones de UI e redes sociais — sem dependências externas de imagens |
| **Google Fonts** | `Inter Tight` (headings e display), `Inter` (body text), `Roboto Mono` (labels, tags, monoespaçado) |

## Arquitetura

```
/
├── index.html     # Página principal (SPA single-page)
├── style.css      # Estilos globais (tema, layout, componentes)
├── script.js      # Interatividade (canvas, reveal, counters, nav, form)
└── README.md      # Esta documentação
```

Compatível 100% com **GitHub Pages** — arquivos estáticos na raiz do repositório, sem dependências de build ou servidor.

## Seções do Site

1. **Announcement Bar** — faixa superior com informações de localização e CTA WhatsApp
2. **Navegação** — fixa com backdrop blur ao scroll, menu hamburger mobile
3. **Hero** — título de impacto, canvas com rede de partículas interativa (mouse), ilustração SVG animada de rede de projetos, logomarca grande
4. **Stats** — contadores animados (30+ anos, 150+ projetos, 100+ clientes, 12+ setores)
5. **Serviços** — 4 cards glassmorphism (Gestão de Projetos, Transformação Digital, Inovação, IA)
6. **Metodologia** — 4 etapas (Diagnóstico → Estratégia → Execução → Evolução)
7. **Cases** — 3 cases com resultados mensuráveis
8. **Sobre** — história, localização, logomarca médio
9. **Depoimentos** — 3 testimonials de clientes
10. **Contato** — formulário + links diretos (e-mail, WhatsApp, endereço)
11. **Footer** — logomarca pequeno, links, redes sociais (LinkedIn, Instagram, GitHub)
12. **WhatsApp FAB** — botão flutuante que aparece após scroll

## Design System

- **Paleta**: Background `#08080f`, Surface `rgba(255,255,255,0.04)`, Accent Indigo `#818CF8`, Accent Violet `#C084FC`, Accent Orange `#F97316`
- **Tipografia responsiva**: `clamp()` para H1 (3.2rem → 5.5rem), `Inter Tight` weight 800 para display
- **Glassmorphism**: `backdrop-filter: blur(12px)` + fundo semi-transparente + borda sutil
- **Animações**: scroll reveal com Intersection Observer, canvas particles, SVG dash animations, ring pulse, orbit rotation, counter easing (cubic ease-out)
- **Acessibilidade**: `aria-label`, `role`, `alt`, `prefers-reduced-motion` support

## Deploy — GitHub Pages

1. Faça push do repositório para o GitHub
2. Vá em **Settings → Pages**
3. Source: `Deploy from a branch` → branch `main` → pasta `/ (root)`
4. O site estará disponível em `https://<usuario>.github.io/<repositorio>/`

Para usar o domínio `projekt.com.br`, adicione um arquivo `CNAME` na raiz com o conteúdo `projekt.com.br` e configure os registros DNS do domínio apontando para o GitHub Pages.

## Personalização

- **Número de WhatsApp**: substituir `5541999999999` em todo o `index.html` pelo número real
- **E-mail**: substituir `contato@projekt.com.br` pelo e-mail real
- **Formulário de contato**: integrar com [Formspree](https://formspree.io), [EmailJS](https://emailjs.com) ou endpoint próprio — ver `initForm()` em `script.js`
- **Redes sociais**: atualizar os `href` dos links no footer com os perfis reais

---

*© 2025 Projekt Consultoria em Tecnologia. Curitiba, Paraná — Brasil.*
