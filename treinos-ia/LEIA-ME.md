# Treinos IA

App de treino instalável (PWA), em português.

- Endereço: https://jnsolucoestecnologicas.github.io/Agenda/treinos-ia/
- Com a ficha ABCDEF pronta: https://jnsolucoestecnologicas.github.io/Agenda/treinos-ia/#abc
- Banco e contas: projeto `carga` no Supabase (`banco/esquema.sql` e as funções `criar-conta` e `descanso`).
- Notificação do fim do descanso: `banco/funcoes/descanso`. O app pede, o servidor espera a hora e envia. As chaves ficam só no banco.
- A cada nova versão, mude a versão em `sw.js` e nos `?v=` do `index.html`.
- A recuperação de senha por e-mail só funciona depois de configurar um SMTP próprio no Supabase e pôr `email: true` em `config.js`.
- Para continuar o projeto (regras, ferramentas e pendências), veja `CLAUDE.md`.

Veja `CREDITOS.md` antes de trocar ou redistribuir as ilustrações.
