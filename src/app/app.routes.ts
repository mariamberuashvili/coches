import { Routes } from '@angular/router';
import { ListaClientesComponent } from './componentes/lista-clientes/lista-clientes.component';
import { DetalleClienteComponent } from './componentes/detalle-cliente/detalle-cliente.component';
import { ListaCochesComponent } from './componentes/lista-coches/lista-coches.component';

export const routes: Routes = [
  { path: '', redirectTo: '/listaClientes', pathMatch: 'full' },
  { path: 'listaClientes', component: ListaClientesComponent },
  { path: 'detalleCliente/:id', component: DetalleClienteComponent },
  { path: 'listaCoches', component: ListaCochesComponent },
];
