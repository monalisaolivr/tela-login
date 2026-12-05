# Tela de Login

Projeto de estudo: tela de login em HTML, CSS e JavaScript, com alternância de tema claro/escuro.

## Medidas de segurança aplicadas
- Campo de senha com `type="password"` e `autocomplete` adequados
- Limites de tamanho coerentes (senha de 8 a 128 caracteres; e-mail até 254)
- Eventos ligados via JavaScript, sem `onclick` no HTML
- Uso de `textContent` em vez de `innerHTML`
- Política de segurança de conteúdo (CSP) restringindo a origem de scripts, estilos e fontes

## Limitações conhecidas
- Este projeto **não tem autenticação real**: não há servidor nem banco de dados.
- A página `enter.html` pode ser aberta diretamente pela URL.
- Validação no front-end melhora a experiência, mas **não é proteção**: ela pode ser contornada.

## Próximos passos
- Criar um backend (ex.: Python + Flask) com banco SQLite
- Guardar senhas com hash (bcrypt ou argon2)
- Usar consultas parametrizadas e limitar tentativas de login
- Documentar a versão vulnerável e a corrigida
