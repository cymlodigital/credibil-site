# Credibil Lda — Website institucional

Website institucional responsivo da Credibil Lda, empresa de construção modular em Luanda.

## Executar localmente

Requer Node.js 18 ou superior. Não precisa de instalar dependências.

```bash
node server.js
```

Abra `http://localhost:3000` no navegador. O servidor usa a variável `PORT` quando definida; por omissão, usa a porta 3000.

## Estrutura

- `public/index.html` — página institucional
- `public/styles.css` — estilos responsivos e tipografia Manrope
- `public/script.js` — menu, acordeão, carrossel e formulário de e-mail
- `public/images/` — fotografias originais e logótipo transparente enviados pelo utilizador
- `public/credibil-mark.svg`, `public/favicon.svg` — referências ao logótipo atual
- `server.js` — servidor HTTP estático
- `plan.md`, `TODO.md` — plano e âmbito do projeto

O formulário prepara uma mensagem no cliente de e-mail do visitante; não existe backend de envio configurado.
