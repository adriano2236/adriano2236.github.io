# Portfólio profissional de Adriano Almeida

Portfólio de desenvolvimento web e inteligência artificial para apresentar projetos demonstrativos, serviços e competências, receber pedidos de orçamento e conversar sobre oportunidades remotas. [Acesse o portfólio](https://adriano2236.github.io/).

## Tecnologias e funcionalidades

HTML semântico, CSS e JavaScript nativo, com fontes e imagens servidas localmente. O site inclui temas claro e escuro, conteúdo em português e inglês, preferências persistentes, links para demonstrações e código-fonte e dois atalhos de WhatsApp com mensagens iniciais distintas.

## Estrutura

- `index.html` — conteúdo em português, traduções em inglês, seções e metadados.
- `styles.css` — estilos, temas e regras responsivas.
- `portfolio.js` — preferências e troca de idioma.
- `assets/` — capturas dos projetos, marca, fontes com licenças e imagem de compartilhamento.
- `robots.txt` e `sitemap.xml` — configuração de rastreamento e URL canônica.
- `.nojekyll` — serve o conteúdo como arquivos estáticos no GitHub Pages.

## Execução local

Na raiz do repositório, rode `python3 -m http.server 8000` e abra `http://localhost:8000/`. Os arquivos são servidos diretamente, sem dependências a instalar ou etapa de build.

## Como atualizar

- **Projetos** — acrescente um `article.project` em `#projetos`. Inclua uma captura otimizada em `assets/`, declare suas dimensões e informe categoria, propósito, funcionalidades e tecnologias. Identifique demonstrações fictícias e confira o link público e o do código-fonte.
- **Contatos** — edite os destinos em `#contato`. Para os botões do WhatsApp, mantenha o número internacional em dígitos e codifique o texto de cada mensagem no parâmetro `text`. Atualize simultaneamente `href` (PT-BR), `data-href-en` (EN) e os rótulos visíveis.
- **Competências** — atualize a lista do grupo correspondente em `#sobre`, mantendo o texto em português e a tradução em `data-en` quando aplicável.
- **Compartilhamento** — revise título, descrições, imagem e URLs no `<head>`. O conteúdo inicial e a prévia social usam português, e a opção em inglês é carregada pelo seletor na mesma URL.

## Publicação

Valide o site localmente e integre o commit aprovado à `main`. Em **Settings → Pages**, mantenha a origem **Deploy from a branch** configurada para `main` e `/ (root)`. O GitHub Pages publica o conteúdo estático a partir dessa origem. Confira a execução de Pages em **Actions** e verifique o site público após o deploy. Para marcar uma nova versão, crie uma tag Git no commit integrado e envie-a ao remoto.

## Pendência

Adicionar o link do LinkedIn quando a URL oficial do perfil for confirmada.
