# Mapas de Aprovação CNH

- `site-original/`: cópia fiel do site que estava em cnh.viasaber.com.br (HTML, CSS, imagens e vídeos), baixada em 02/12/2026.
- `site-novo/`: página reconstruída. HTML estático puro, sem build. Para publicar, suba o conteúdo da pasta em qualquer hospedagem estática (Vercel, Netlify, Hostinger) e aponte o domínio.
- Publicado em https://mapas-da-aprovacaodetran.netlify.app (Netlify, publica a pasta `site-novo` sem build, conforme `site-novo/netlify.toml`).

O pixel da Meta, a UTMify e o link de checkout da Greenn foram mantidos iguais aos do site original.

## Área do aluno (entrega)

Publicada na Vercel em https://mapas-cnh-aluno-7k3q9x.vercel.app (fora do Google: robots.txt e X-Robots-Tag noindex).
Para atualizar: em `produto/`, rode `npm run gerar` e `npm run publicar`; a pasta `area-do-aluno/` é o que vai para a Vercel.
