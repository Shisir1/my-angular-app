import { RouterModule, Routes } from '@angular/router';
import { ProductDetail } from './pages/product-detail/product-detail';
import { NgModule } from '@angular/core';
import { ProductList } from './pages/product-list/product-list';

export const routes: Routes = [
    { path: '', redirectTo: 'products', pathMatch: 'full' },
    { path: 'products', component: ProductList },
    { path: 'products/:id', component: ProductDetail },
    { path: '**', redirectTo: 'products' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})

export class AppRoutingModule {}
