import { Component } from '@angular/core';
import { Cliente, ClientesService } from '../../servicios/clientes.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-clientes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-clientes.component.html',
})
export class ListaClientesComponent {
  clientes: Cliente[] = [];

  constructor(private clientesService: ClientesService) {
    this.clientes = this.clientesService.getClientes();
  }
}
