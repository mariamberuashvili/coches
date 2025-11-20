import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Car {
  marca: string;
  color: string;
  precio: number;
  anio: string; 
}

@Component({
  selector: 'app-lista-coches',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-coches.component.html',
})
export class ListaCochesComponent {
  marca = '';
  color = '';
  precio = 0;
  anio = '';
  cars: Car[] = [];

  constructor() {
    const stored = localStorage.getItem('cars');
    if (stored) this.cars = JSON.parse(stored);
  }

  guardar() {
    localStorage.setItem('cars', JSON.stringify(this.cars));
  }
anadirCar() {
  this.cars.push({
    marca: this.marca,
    color: this.color,
    precio: this.precio,
    anio: this.anio
  });
  this.guardar();   
  this.marca = '';
  this.color = '';
  this.precio = 0;
  this.anio = '';
}


  borrarCar(i: number) {
    this.cars.splice(i, 1);
    this.guardar();
  }

  editarCar(i: number) {
    const car = this.cars[i];
    this.marca = car.marca;
    this.color = car.color;
    this.precio = car.precio;
    this.anio = car.anio;
    this.borrarCar(i);
  }
}
