import { Injectable } from '@angular/core';
import { Cliente } from '../modelos/cliente';

@Injectable({
  providedIn: 'root' 
})
export class ClientesService {
  private clientes: Cliente[] = [
    { id: 1, nombre: 'Juan Pérez', direccion: 'Calle 123', obs: 'Ninguna' },
    { id: 2, nombre: 'Ana García', direccion: 'Avenida 456', obs: 'VIP' }
  ];

  getClientes(): Cliente[] {
    return this.clientes;
  }

  getClienteById(id: number): Cliente | undefined {
    return this.clientes.find(cliente => cliente.id === id);
  }
}