# PROMPT PARA O CLAUDE CODE — Operação "Atlas de Hallazgos Semiológicos"

> Cole este arquivo inteiro no Claude Code (ou salve como `CLAUDE.md` na raiz do projeto).
> Ele descreve o produto, tudo que já foi feito e o que falta para automatizar a operação:
> criativos → página de vendas com pixel → Hotmart → campanha no Meta → monitoramento.

---

## 0. Regras de trabalho (leia primeiro)

- **Idioma de TODO o material público: espanhol neutro (América Latina).** Comigo, fale em português.
- **Nunca ative campanha, conjunto ou anúncio sem minha confirmação explícita no chat.** Crie tudo PAUSADO.
  Antes de ativar, me mostre: conta, orçamento diário, países, públicos, criativos e URL.
- **Não invente números do produto.** Os números corretos estão na seção 1. Não diga "mais de 280",
  "16 módulos" nem que flashcards/casos estão incluídos no preço.
- Não coloque tokens, senhas ou chaves em arquivos commitados. Use variáveis de ambiente.
- Antes de publicar qualquer mudança na página, rode localmente e confira no celular (375px).
- Ao terminar cada etapa, marque o checklist da seção 6 e me diga o que mudou em 2–3 linhas.

---

## 1. O produto (fatos verificados nos PDFs)

| Item | Valor |
|---|---|
| Produto principal | **Atlas de Hallazgos Semiológicos** — PDF, 96 páginas, **15 módulos**, **280 mapas** numerados (mapa 01 a 280) + seções finais (referências, checklist, uso responsável) |
| Order bump 1 | **160 Flashcards de Hallazgos y Señales de Alarma** — 46 páginas (complemento OPCIONAL no checkout) |
| Order bump 2 | **30 Casos Clínicos Comentados de Semiología** — 68 páginas (complemento OPCIONAL no checkout) |
| Preço | De US$ 19,90 por **US$ 12,90** (pagamento único) |
| Garantia | 7 dias |
| Checkout | Hotmart — `https://pay.hotmart.com/P108717987A?checkoutMode=10&bid=1795977235983` |
| Página de vendas | `https://hallazgosatlas.netlify.app/` |
| Público | Estudantes de Medicina/Enfermagem/saúde, LatAm + Espanha |

Módulos do Atlas (15): 01 Anamnesis e historia clínica · 02 Exploración física general · 03 Signos vitales ·
04 Sistema cardiovascular · 05 Sistema respiratorio · 06 Abdomen y sistema digestivo · 07 Sistema neurológico ·
08 Sistema músculo-esquelético · 09 Cabeza, cuello y sentidos · 10 Sistema genitourinario · 11 Piel y faneras ·
12 Evaluación pediátrica · 13 Estado mental · 14 Evaluación inicial y señales de alarma · 15 Adulto mayor y evaluación funcional.

**Observações técnicas dos PDFs:**
- Os 3 PDFs são só imagem (sem camada de texto). Para extrair texto: `pdftoppm -r 150 -png` + `tesseract -l spa`.
- O Atlas tem ~102 MB. Para entregar/servir na web, comprimir com Ghostscript (`-dPDFSETTINGS=/ebook`).
- **Defeito a corrigir no produto:** título cortado em "Señales de alarma que nunca deben ignorarse"
  (Flashcards, pág. 44) e em "Cuadro general de señales de alarma" (Casos, pág. 65).
- Flashcards pág. 4: numeração pula de Tarjeta 002 para 004 — conferir.

---

## 2. O que JÁ foi feito

### 2.1 Criativos de vídeo (ElevenLabs)
- 3 roteiros aprovados (espanhol, 9:16, sem preço, voz feminina).
- Voz: **"Estrella Rosso"** — ElevenLabs `voice_id = oCDz73uZlD9qe09Zp37t`, modelo `eleven_v4`.
- Flow no ElevenLabs: `fT2kCR7N2UOj0eMkPo07` (narrações, frases de correção e 4 cenas).
- 4 cenas de IA (Kling 2.5 Turbo, 9:16, 5s) já geradas e baixadas em `criativos/clips/`:
  `c1_cansada.mp4`, `c1_examen.mp4`, `c2_tablet.mp4`, `c3_urgencias.mp4`.
- Narrações corrigidas (já com "280 mapas en 15 módulos" e "complementos opcionales") em `criativos/audio/`:
  `vo1b.mp3`, `vo2b.mp3`, `vo3.mp3`.
- Script de montagem `criativos/build.py` (Python + Pillow + numpy + ffmpeg): monta cada vídeo com
  cenas de IA + páginas REAIS dos PDFs com zoom lento + legendas e selos em espanhol + tela final com CTA.
  **As definições (VIDEOS = {...}) já estão com textos e tempos corrigidos.**
- Créditos ElevenLabs restantes: ~1.400 (vídeo de IA custa ~2.100 por cena no Kling 2.5 Turbo — não gere novas cenas sem me perguntar).

### 2.2 Página de vendas (Netlify)
- Site Netlify: nome `hallazgosatlas`, **siteId `94a1abd0-aeb4-41db-9ffa-5271b434871f`**,
  teamId `6aff4c2bcecfb05d2307b788`. Feito originalmente por um Agent Runner do Netlify (React + Vite).
- Não tenho o código-fonte React; fiz um **espelho do build publicado** em `site/dist/`
  (index.html, assets/index-COILBwpI.js, CSS, fontes, 96 páginas webp, order-bumps, robots, sitemap).
- O bundle já tem: checkout Hotmart, repasse de UTMs/fbclid para o checkout (função `Me`),
  evento `InitiateCheckout` via `window.fbq` e `dataLayer` nos botões de checkout,
  e um config `tracking:{metaPixelId:null}` (pixel ainda NÃO instalado).

### 2.3 Meta
- A conta do Meta está conectada ao Claude via **Windsor.ai (Paid Media)**. Contas de anúncio disponíveis:
  `1107374368594553` Guide Maintenance HVAC · `1172644945225706` Fábrica De Monstros ·
  `1497681142277623` Hosana Oliveira · `4624330241216898` Atlas Industriales.
- O Windsor permite: criar campanha/conjunto/anúncio (pausados), subir vídeo por URL pública
  (`create_ad_video`), buscar locais/interesses, criar públicos de site e lookalike, pausar/ativar, ler métricas.
  **Ele NÃO cria pixel** — o pixel é criado manualmente no Gerenciador de Eventos.
- Parâmetros aprovados por mim: **orçamento US$ 5/dia**, países **LatAm hispânica + Espanha**.

---

## 3. O que FALTA fazer (em ordem)

### Etapa A — Renderizar os 3 vídeos corrigidos
1. Instale dependências: `pip install pillow numpy` e `ffmpeg`, `poppler-utils` (pdftoppm).
2. Coloque os 3 PDFs em `pdfs/`. Renderize as páginas usadas pelo build.py em `criativos/pages/`:
   - Atlas (190 dpi): páginas 1, 20, 23, 25, 33, 41, 51, 66, 84, 85 → `atlas-XX.png` (dois dígitos).
     Depois **recorte as margens em branco** de cima/baixo de cada atlas-XX.png (linhas com desvio-padrão < 12).
   - Flashcards (170 dpi): páginas 1, 11, 44 → `flash-XX.png`.
   - Casos (170 dpi): páginas 1, 5, 6 → `caso-XX.png`.
3. Ajuste os caminhos de fonte no topo do build.py para o seu sistema (`FB` = sans bold, `FS` = serif bold;
   no Mac ex.: `/System/Library/Fonts/Supplemental/Arial Bold.ttf` e `Georgia Bold.ttf`).
4. Rode `python3 criativos/build.py 1`, `2` e `3` → `criativos/out/atlas_hallazgos_creativo_{1,2,3}.mp4`.
5. Confira: 1080×1920, 30fps, áudio AAC, legendas batendo com a fala. Extraia 6 frames de cada e me mostre.
   Resultado esperado: vídeo 1 ≈ 25s, vídeo 2 ≈ 27s, vídeo 3 ≈ 21s.

### Etapa B — Pixel do Meta
1. **Eu** crio o pixel em business.facebook.com/events_manager2 → Conectar fontes de dados → Web → Pixel
   (nome "Atlas Hallazgos") e te passo o **ID do pixel**. Peça o ID se ainda não tiver.
2. Instale o pixel no `<head>` de `site/dist/index.html` (código base oficial do Meta com
   `fbq('init','<PIXEL_ID>')` e `fbq('track','PageView')`). O bundle já dispara `InitiateCheckout` sozinho
   quando `window.fbq` existe.
3. Adicione `ViewContent` quando a seção de oferta (`#oferta`) aparecer na tela (IntersectionObserver, 1 vez).
4. Não precisa de `Purchase` na página — a compra acontece na Hotmart (Etapa D).

### Etapa C — Melhorias de conversão na página (sem quebrar o React)
Como só temos o build, faça as melhorias com um script vanilla extra (`/assets/cro.js`) carregado no index.html,
ou editando strings do bundle com muito cuidado. Melhorias aprovadas:
1. **Barra fixa de CTA no celular** (bottom bar): "Atlas · US$ 12,90 — QUIERO ACCESO" que leva ao checkout
   Hotmart **repassando UTMs/fbclid** (mesma lógica da função `Me` do bundle) e dispara `InitiateCheckout`.
   Aparece depois de rolar 600px; some quando a seção `#oferta` estiver visível.
2. **Preço visível mais cedo**: selo "Acceso inmediato · US$ 12,90 · Garantía de 7 días" logo abaixo do hero.
3. **Coerência com os anúncios**: manter claro que Flashcards e Casos são complementos opcionais no checkout.
4. Meta tags Open Graph (og:title, og:description, og:image usando `/assets/pages/main-1.webp`) para o link
   ficar bonito no Facebook/WhatsApp.
5. Verifique Lighthouse mobile (performance ≥ 85, sem erros de console).
Não altere preço, garantia, checkout nem textos de promessa médica.

### Etapa D — Deploy no Netlify
1. Crie `site/netlify.toml` com:
   ```toml
   [build]
     publish = "dist"
     command = "echo 'static deploy'"
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```
2. Faça primeiro um **deploy de rascunho** (`netlify deploy --dir=site/dist --site 94a1abd0-aeb4-41db-9ffa-5271b434871f`),
   me mande a URL de preview, e só depois de eu aprovar rode com `--prod`.
3. **Aviso:** se alguém rodar de novo o Agent Runner/fonte original no Netlify, ele sobrescreve este deploy.
   Guarde `site/dist` no git.
4. Depois do deploy: abra a página com `?utm_source=test&fbclid=abc`, clique no CTA e confirme que a URL da
   Hotmart recebeu os parâmetros. Use o Meta Pixel Helper / "Testar eventos" para ver PageView,
   ViewContent e InitiateCheckout.

### Etapa E — Pixel na Hotmart (eu faço, você me guia)
Me passe o passo a passo atual da Hotmart para cadastrar o pixel do Meta no produto
(Produto → Ferramentas → Pixel de rastreamento → Facebook → colar o ID; marcar eventos de checkout e compra).
Se houver opção de API de Conversões/Token, explique como gerar o token no Gerenciador de Eventos.
Depois confirme comigo com uma compra de teste ou o "Testar eventos" que `Purchase` está chegando.

### Etapa F — Campanha no Meta (via Windsor.ai, tudo PAUSADO)
Pergunte antes: **qual conta de anúncio** usar e o **ID da página "Atlas Hallazgoss"**.
1. Hospede os 3 MP4 numa URL pública (ex.: `site/dist/ads/`) só para o `create_ad_video` buscar; depois remova.
2. Campanha: objetivo **Vendas** (OUTCOME_SALES), nome `ATLAS | Vendas | ES | Teste criativos`.
   Orçamento **US$ 5/dia** (CBO na campanha).
3. Conjunto: otimização para **Purchase** no pixel (se o pixel ainda não tiver eventos, use
   InitiateCheckout no começo e me avise). Países: AR, BO, CL, CO, CR, DO, EC, ES, GT, HN, MX, NI, PA, PE, PY,
   SV, UY, VE (use `search_locations` para pegar as chaves). Idade 18–34. Público aberto (Advantage+)
   ou interesses de Medicina/Enfermagem/estudante de medicina (`search_targeting`).
   Posicionamentos: Reels/Stories/Feed (Advantage+).
4. 3 anúncios (um por vídeo). URL de destino:
   `https://hallazgosatlas.netlify.app/?utm_source=meta&utm_medium=paid&utm_campaign=atlas_teste&utm_content=criativo{1|2|3}`
   CTA "Más información" ou "Comprar". Textos sugeridos (espanhol):
   - Texto principal 1: "¿Estudias semiología y nada se te queda? 280 mapas visuales en 15 módulos para pasar del síntoma al hallazgo y del hallazgo al razonamiento clínico. Acceso inmediato."
   - Texto principal 2: "Mira el Atlas por dentro: cardiovascular, respiratorio, abdomen, neurológico, pediatría, adulto mayor… cada sistema en mapas ilustrados. Flashcards y casos clínicos disponibles como complementos opcionales."
   - Texto principal 3: "Hay señales de alarma que un estudiante nunca puede ignorar. En el Atlas están destacadas en rojo para que las reconozcas al instante."
   - Título: "Atlas de Hallazgos Semiológicos" · Descrição: "96 páginas · 15 módulos · Garantía de 7 días"
5. Me mostre o resumo completo e **espere meu "pode ativar"** para chamar `enable_campaign`/`enable_adset`/`enable_ad`.

### Etapa G — Automação contínua
1. Relatório diário (via Windsor `get_data`, conector `facebook`): gasto, CPM, CTR, CPC, InitiateCheckout,
   Purchase, custo por compra, por anúncio. Salve em CSV e me mande um resumo curto.
2. Regras sugeridas (sempre me pergunte antes de executar):
   - Após US$ 10 gastos num anúncio sem nenhum InitiateCheckout → sugerir pausar.
   - Anúncio com custo por compra < US$ 8 por 3 dias → sugerir subir orçamento 20%.
3. Quando houver ≥ 100 visitantes de página: criar público de site (`create_website_audience`) de quem
   iniciou checkout e não comprou (remarketing) e lookalike 1% de compradores.
4. Se eu pedir, agende esse relatório como tarefa diária.

---

## 4. Estrutura de pastas esperada
```
atlas-hallazgos/
├─ PROMPT_CLAUDE_CODE.md   (este arquivo / CLAUDE.md)
├─ pdfs/                   (Atlas_Hallazgos.pdf, 160_flashs_hallazgos.pdf, 30_Casos_Clinicos_Semiologia.pdf)
├─ criativos/
│  ├─ build.py
│  ├─ audio/  vo1b.mp3 vo2b.mp3 vo3.mp3
│  ├─ clips/  c1_cansada.mp4 c1_examen.mp4 c2_tablet.mp4 c3_urgencias.mp4
│  ├─ pages/  (gerado na Etapa A)
│  └─ out/    (vídeos finais)
└─ site/
   ├─ dist/   (espelho da página publicada — editar aqui)
   └─ netlify.toml
```

## 5. Roteiros finais (referência — já estão nos áudios)
**Criativo 1:** ¿Estudias semiología y sientes que nada se te queda? Páginas y páginas de texto… y en la práctica, te quedas en blanco. El Atlas de Hallazgos Semiológicos lo convierte todo en mapas visuales: 280 mapas en 15 módulos. Del síntoma al hallazgo, del hallazgo al razonamiento clínico. Paso a paso. Accede hoy al Atlas. El enlace está aquí abajo.

**Criativo 2:** Mira lo que hay dentro del Atlas de Hallazgos Semiológicos. Cardiovascular, respiratorio, abdomen, neurológico, pediatría, adulto mayor… cada sistema en mapas ilustrados. Y como complementos opcionales: 160 flashcards con preguntas y respuestas para repasar en minutos. Y 30 casos clínicos comentados para entrenar tu razonamiento como en la vida real. Agrégalos en el checkout si quieres. Empieza hoy.

**Criativo 3:** Hay señales de alarma que un estudiante nunca puede ignorar. Vía aérea comprometida, déficit neurológico súbito, dolor con inestabilidad… ¿sabrías reconocerlas? En el Atlas, cada señal de alarma está marcada en rojo, para que la veas al instante. Aprende a verlas antes de que sea tarde. Enlace abajo.

## 6. Checklist
- [ ] A. 3 vídeos renderizados e conferidos
- [x] B. ID do pixel recebido e instalado (PageView, ViewContent, InitiateCheckout) · pixel 2596784637476710, conferido no Testar eventos
- [x] C. Melhorias de conversão aplicadas (barra fixa, selo de preço, OG tags) · Lighthouse pendente
- [x] D. Página nova em atlas-de-hallazgos-semiologicos.netlify.app (site 818d990c-be26-4c0f-8acb-f152d6349237); UTMs chegando na Hotmart
- [ ] E. Pixel cadastrado na Hotmart; Purchase testado
- [ ] F. Campanha, conjunto e 3 anúncios criados PAUSADOS → aprovados por mim → ativados · conta 1497681142277623, campanha 52604006738708 (R$ 40/dia), conjunto 52604007701508 (sem ES até ter dados DSA); faltam anúncios
- [ ] G. Relatório diário funcionando
- [ ] Extra: corrigir títulos cortados nos PDFs de Flashcards (p.44) e Casos (p.65)
