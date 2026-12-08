import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { MessageService } from 'primeng/api';
import { ProductService } from '../services/product.service';
import { VendaService } from '../services/venda.service';
import { Produto, Venda } from '../models/models';
const modules=[CommonModule,FormsModule,ButtonModule,TableModule,CardModule,DialogModule,InputNumberModule,SelectModule,TagModule];
@Component({selector:'app-vendas',standalone:true,imports:modules,templateUrl:'./vendas.component.html'})
export class VendasComponent implements OnInit {
 private api=inject(VendaService);private prod=inject(ProductService);private msg=inject(MessageService);
 produtos:Produto[]=[]; vendas:Venda[]=[]; carrinho:{produto:Produto;quantidade:number}[]=[]; selecionado:Produto|null=null; quantidade:number|null=1; busy=false; detalhe:Venda|null=null; modal=false;
 ngOnInit(){this.carregar();} erro(e:any){this.msg.add({severity:'error',summary:'Erro',detail:e.error?.message||'Não foi possível acessar a API.'});}
 carregar(){this.prod.listar().subscribe({next:r=>this.produtos=r.filter(p=>p.ativo&&p.estoque>0),error:e=>this.erro(e)});this.api.listar().subscribe({next:r=>this.vendas=r,error:e=>this.erro(e)});}
 adicionar(){const p=this.selecionado,q=this.quantidade;if(!p||q===null||!Number.isInteger(q)||q<1)return;const item=this.carrinho.find(i=>i.produto.id===p.id);if((item?.quantidade??0)+q>p.estoque){this.msg.add({severity:'warn',summary:'Estoque insuficiente'});return;}if(item)item.quantidade+=q;else this.carrinho.push({produto:p,quantidade:q});this.carrinho=[...this.carrinho];this.selecionado=null;this.quantidade=1;}
 remover(id:number){this.carrinho=this.carrinho.filter(i=>i.produto.id!==id);}
 get total(){return this.carrinho.reduce((s,i)=>s+Math.round(i.produto.preco*100)*i.quantidade,0)/100;}
 get valido(){return this.carrinho.length>0&&this.carrinho.every(i=>Number.isInteger(i.quantidade)&&i.quantidade>=1&&i.quantidade<=i.produto.estoque);}
 finalizar(){if(!this.valido||this.busy)return;this.busy=true;this.api.criar({status:'FINALIZADA',itens:this.carrinho.map(i=>({produto:{id:i.produto.id},quantidade:i.quantidade,precoUnitario:i.produto.preco}))}).subscribe({next:()=>{this.busy=false;this.carrinho=[];this.selecionado=null;this.quantidade=1;this.msg.add({severity:'success',summary:'Venda finalizada com sucesso'});this.carregar();},error:e=>{this.busy=false;this.erro(e);}});}
 abrir(v:Venda){this.detalhe=v;this.modal=true;}
}