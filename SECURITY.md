# Segurança

Encontrou uma falha? Não abra uma issue pública. Use **Security → Report a vulnerability** neste repositório no GitHub (aviso privado).

## O que o jogo faz para se proteger

- **Sem segredos no repositório.** A única chave é a publicável do Supabase, pública por projeto. Quem protege os dados são as regras RLS em `supabase/esquema.sql`: cada pessoa só lê e grava a própria linha. A chave `service_role` nunca entra aqui.
- **Content Security Policy** em todas as páginas: nenhum script ou estilo inline, scripts só do próprio site e do jsDelivr (ainda liberado, mas sem uso: a biblioteca de login é servida pelo próprio site, com a cópia conferida em `testes/biblioteca.mjs`), conexões só com o Rust Playground e o Supabase.
- **Rust Playground.** O código é enviado só depois do consentimento, sem cookies (`credentials: omit`), sem referrer, com limite de 20 mil caracteres, tempo limite de 30 s e o botão travado enquanto espera. O código roda no servidor do Playground, nunca no navegador da pessoa. A resposta é mostrada como texto, sempre escapada.
- **Sem HTML vindo de fora.** Todo texto de conteúdo, diagnóstico ou saída é escapado antes de ir para a página.
- **CI só de leitura** (`permissions: contents: read`), com a action de checkout fixada por hash e sem credenciais persistidas.
- **Branch main protegida** por ruleset (`docs/github/ruleset-hermit-rs.json`): PR obrigatório, check `conteudo` verde, sem force push e sem exclusão.
