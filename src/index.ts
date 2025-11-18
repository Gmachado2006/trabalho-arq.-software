import { EmailService, User } from './Observer';

console.log('=== Sistema de Notificações ===');

const emailService = new EmailService();

const user1 = new User('João');
const user2 = new User('Maria');
const user3 = new User('Pedro');

emailService.subscribe(user1);
emailService.subscribe(user2);
emailService.subscribe(user3);

emailService.sendEmail('Promoção de Black Friday!');
emailService.sendEmail('Seu pedido foi enviado');