import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../models/cliente';

@Component({
  selector: 'app-cliente-componente',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './cliente-componente.html',
  styleUrl: './cliente-componente.css',
})
export class ClienteComponente {
  cliente: Cliente = new Cliente(); //instanciando um objeto

  salvar(){
    console.log(this.cliente);
  }

}
