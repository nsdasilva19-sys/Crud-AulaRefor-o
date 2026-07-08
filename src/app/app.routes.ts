import { Routes } from '@angular/router';
import { ClienteComponente } from './components/cliente-componente/cliente-componente';
import { ProdutoComponent } from './components/produto-component/produto-component';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'cliente',
        pathMatch: 'full'
    },
    {
        path: 'cliente',
        component: ClienteComponente
    },
    {
        path:'produto',
        component: ProdutoComponent
    },
    {
        path:'**',
        redirectTo:'cliente'
    }
];
