import { Injectable } from '@angular/core';

export interface Cliente {
  id: number;
  nombre: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class ClientesService {
  private clientes: Cliente[] = [
    { id: 1, nombre: 'Juan Perez', email: 'juan@example.com' },
    { id: 2, nombre: 'Maria Lopez', email: 'maria@example.com' },
  ];

  getClientes(): Cliente[] {
    return this.clientes;
  }

  getCliente(id: number): Cliente | undefined {
    return this.clientes.find(c => c.id === id);
  }
}
