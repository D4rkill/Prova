import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-imc',
  standalone: false,
  templateUrl: './imc.html',
  styleUrl: './imc.css'
})
export class Imc implements OnInit {
  quilos: number = 0;
  altura: number = 0;
  resultado: number = 0;

  ngOnInit(): void {
  }

  calcular(): void {
    this.resultado = (this.quilos / (this.altura * this.altura))

    if (this.resultado < 18.5) {
      alert("Seu IMC foi " + this.resultado.toFixed(2) + ", você está abaixo do peso");
    } else if (this.resultado > 18.5 && this.resultado < 24.9) {
      alert("Seu IMC foi " + this.resultado.toFixed(2) + ", você está com o peso normal");
    } else if (this.resultado > 25 && this.resultado < 29.9) {
      alert("Seu IMC foi " + this.resultado.toFixed(2) + ", você está com sobrepeso");
    } else if (this.resultado > 30 && this.resultado < 34.9) {
      alert("Seu IMC foi " + this.resultado.toFixed(2) + ", você está com obesidade grau 1");
    } else if (this.resultado > 35 && this.resultado < 39.9) {
      alert("Seu IMC foi " + this.resultado.toFixed(2) + ", você está com obesidade grau 2");
    } else if (this.resultado > 40) {
      alert("Seu IMC foi " + this.resultado.toFixed(2) + ", você está com obesidade grau 3");
    }
  }
}
