import { Component } from '@angular/core';
import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ProdutosComponent } from './components/produtos.component';
import { VendasComponent } from './components/vendas.component';
@Component({selector:'app-root',standalone:true,imports:[ToolbarModule,ButtonModule,ToastModule,ConfirmDialogModule,ProdutosComponent,VendasComponent],template:`<p-toast/><p-confirmdialog/><header><p-toolbar><ng-template #start><strong><i class="pi pi-shopping-bag"></i> Sistema de Vendas</strong></ng-template><ng-template #end><p-button label="Produtos" icon="pi pi-box" [outlined]="area!=='produtos'" (onClick)="area='produtos'"/><p-button label="Vendas" icon="pi pi-shopping-cart" [outlined]="area!=='vendas'" (onClick)="area='vendas'"/></ng-template></p-toolbar></header><main>@if(area==='produtos'){<app-produtos/>}@else{<app-vendas/>}</main>`})
export class AppComponent { area='produtos'; }