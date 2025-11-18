export interface Observer {
  update(message: string): void;
}

export class EmailService {
  private observers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: Observer): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }

  notify(message: string): void {
    this.observers.forEach(observer => observer.update(message));
  }

  sendEmail(message: string): void {
    console.log(\n Enviando email: "${message}");
    this.notify(message);
  }
}

export class User implements Observer {
  constructor(private name: string) {}

  update(message: string): void {
    console.log(` ${this.name} recebeu: "${message}"`);
  }
}