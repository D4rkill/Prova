import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-apolice',
  standalone: false,
  templateUrl: './apolice.html',
  styleUrl: './apolice.css'
})
export class Apolice implements OnInit {
  idade: number = 0;
  sexo: string = "";
  valor: number = 0;
  resultado: number = 0;

  ngOnInit(): void {
  }

  calcular(): void {
    if (this.sexo == "m" && this.idade <= 25) {
      this.resultado = this.valor * 0.15
    } else if (this.sexo == "m" && this.idade > 25) {
      this.resultado = this.valor * 0.10
    } else{
      this.resultado = this.valor * 0.08
    }
  }

}
