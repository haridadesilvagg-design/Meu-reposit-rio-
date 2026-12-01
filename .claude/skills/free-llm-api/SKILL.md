---
name: free-llm-api
description: Liga o Claude Code no Free LLM API (modelos grátis) quando o limite acabar.
---

# Free LLM API no Claude Code

Objetivo: o usuário nunca fica travado no meio do trabalho.

## 1. Confira o roteador

- Teste: `curl -s -o /dev/null -w "%{http_code}" http://localhost:3001` (200 = no ar)
- App de desktop: o endereço é `http://127.0.0.1:31415`. Use ele em todos os comandos.
- Fora do ar: com o OK do usuário e o Docker aberto, rode
  `curl -fsSL https://freellmapi.co/install.sh | bash`

## 2. Chaves

- O usuário cola pelo menos 1 chave grátis (Google AI Studio, Mistral ou OpenRouter) na página Keys do painel. Nunca peça chave no chat.
- A chave unificada (`freellmapi-...`) fica no topo da página Keys. No terminal dele:
  `export FREELLMAPI_API_KEY=<chave unificada>`

## 3. Ligar no Claude Code

- Só quando bater o limite (não grava nada em arquivo):
  `npx freellmapi launch --url http://localhost:3001`
- Fixo: rode antes com `--dry-run`, mostre a diferença e espere o OK do usuário:
  `npx freellmapi setup-claude --url http://localhost:3001 --dry-run`
  Depois rode sem `--dry-run`. Ele faz um backup com data e hora: anote o caminho.

## 4. Troca automática e nota de passagem

- Em erro 429 ou 5xx o roteador esfria a chave e tenta o próximo modelo da Fallback Chain (ordem na página Keys). Cada conversa fica 30 min no mesmo modelo.
- Nota de passagem: adicione `FREELLMAPI_CONTEXT_HANDOFF=on_model_switch` no `~/freellmapi/.env` e rode o instalador de novo (ele mantém o .env).

## 5. Ao assumir uma tarefa no meio

- Leia a conversa e os arquivos alterados, resuma em 3 linhas o que já foi feito e continue de onde parou, sem refazer o que está pronto.
- Ao fechar cada etapa, atualize o NOTAS.md na raiz do projeto: feito, em andamento, próximo passo.

## Regras

- Uso pessoal e testes: nada de produção nem dados sensíveis de clientes.
- Modelos grátis não são o Claude: revise código importante antes de usar.
- Voltar ao normal: abrir o Claude Code do jeito de sempre (launch) ou restaurar o backup (setup-claude).
