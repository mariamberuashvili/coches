import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Cliente, ClientesService } from '../../servicios/clientes.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalle-cliente',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle-cliente.component.html',
})
export class DetalleClienteComponent implements OnInit {
  cliente?: Cliente;

  constructor(
    private route: ActivatedRoute,
    private clientesService: ClientesService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.cliente = this.clientesService.getCliente(id);
  }
}
