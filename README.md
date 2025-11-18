Alunos Elias Júnior e Guilherme Machado.

---

Padrão Observer

Foi implementado um sistema simples de notificações usando o padrão Observer. Quando um email é enviado, todos os usuários inscritos recebem automaticamente.

Como funciona: 

EmailService: Gerencia a lista de usuários e notifica a todos.
User: Recebe as notificações

Benefícios:

Desacoplamento: O serviço de email não precisa conhecer cada usuário
Fácil de expandir: Posso adicionar novos usuários sem mudar o código do serviço
Notificação automática: Um evento notifica todos de uma vez

Esse padão é útil em sistemas de notificação(email, SMS, push), atualizações em tempo real, event-driven systems, dentr outros.

---

Instalação:

npm install

Executar:

npm run dev

Saída:

=== Sistema de Notificações ===

 Enviando email: "Promoção de Black Friday!"
 João recebeu: "Promoção de Black Friday!"
 Maria recebeu: "Promoção de Black Friday!"
 Pedro recebeu: "Promoção de Black Friday!"

 Enviando email: "Seu pedido foi enviado"
 João recebeu: "Seu pedido foi enviado"
 Maria recebeu: "Seu pedido foi enviado"
 Pedro recebeu: "Seu pedido foi enviado"