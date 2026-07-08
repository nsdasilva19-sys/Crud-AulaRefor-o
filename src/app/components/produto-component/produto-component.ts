import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produto } from '../../models/produto';

@Component({
  selector: 'app-produto-component',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './produto-component.html',
  styleUrl: './produto-component.css',
})
export class ProdutoComponent {
  produto: Produto = new Produto;


  calcularTotal():void{
    this.produto.precoTotal = this.produto.precoUnitario * this.produto.quantidade;
  }

  limpar(): void{
    this.produto = new Produto();
  }
  salvar():void{
    console.log("Proutos Cadastrados");
    console.log(this.produto);
    alert("Produto Cadastrado");
    this.limpar();
  }
  carregarImagem(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const arquivo = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.produto.imagem = reader.result as string;
      };
      reader.readAsDataURL(arquivo);
    }
  }

}
