import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';
import { TagModule } from 'primeng/tag';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ProductService } from '../services/product.service';
import { CategoriaService } from '../services/categoria.service';
import { Categoria, Produto } from '../models/models';
const modules=[CommonModule,FormsModule,ButtonModule,TableModule,CardModule,DialogModule,InputTextModule,TextareaModule,InputNumberModule,SelectModule,CheckboxModule,TagModule];
@Component({selector:'app-produtos',standalone:true,imports:modules,templateUrl:'./produtos.component.html'})
export class ProdutosComponent implements OnInit {
 private api=inject(ProductService); private cat=inject(CategoriaService); private msg=inject(MessageService); private confirm=inject(ConfirmationService);
 produtos:Produto[]=[]; categorias:Categoria[]=[]; modal=false; modalCat=false; busy=false; catBusy=false; editId:number|null=null;
 form={nome:'',descricao:'',preco:null as number|null,estoque:0 as number|null,categoriaId:null as number|null,ativo:true}; categoria={nome:'',descricao:''};
 ngOnInit(){this.carregar();this.carregarCategorias();}
 erro(e:any){this.msg.add({severity:'error',summary:'Erro',detail:e.error?.message || 'Não foi possível concluir a operação. Verifique o backend.'});}
 carregar(){this.api.listar().subscribe({next:r=>this.produtos=r,error:e=>this.erro(e)});}
 carregarCategorias(){this.cat.listar().subscribe({next:r=>this.categorias=r,error:e=>this.erro(e)});}
 abrir(p?:Produto){this.editId=p?.id??null;this.form={nome:p?.nome??'',descricao:p?.descricao??'',preco:p?.preco??null,estoque:p?.estoque??0,categoriaId:p?.categoria?.id??null,ativo:p?.ativo??true};this.modal=true;}
 get valido(){const f=this.form;return f.nome.trim().length>=2&&f.nome.trim().length<=150&&f.descricao.length<=500&&f.preco!==null&&f.preco>0.01&&f.estoque!==null&&Number.isInteger(f.estoque)&&f.estoque>=0&&f.categoriaId!==null;}
 salvar(){if(!this.valido||this.busy)return;const f=this.form;const dados={nome:f.nome.trim(),descricao:f.descricao,preco:f.preco!,estoque:f.estoque!,ativo:f.ativo,categoria:{id:f.categoriaId!}};this.busy=true;(this.editId===null?this.api.criar(dados):this.api.atualizar(this.editId,dados)).subscribe({next:()=>{this.busy=false;this.modal=false;this.msg.add({severity:'success',summary:'Produto salvo'});this.carregar();},error:e=>{this.busy=false;this.erro(e);}});}
 salvarCategoria(){if(this.catBusy||this.categoria.nome.trim().length<2||this.categoria.nome.trim().length>100||this.categoria.descricao.length>255)return;this.catBusy=true;this.cat.criar({...this.categoria,nome:this.categoria.nome.trim()}).subscribe({next:c=>{this.catBusy=false;this.modalCat=false;this.categoria={nome:'',descricao:''};this.form.categoriaId=c.id;this.carregarCategorias();this.msg.add({severity:'success',summary:'Categoria cadastrada'});},error:e=>{this.catBusy=false;this.erro(e);}});}
 excluir(p:Produto){this.confirm.confirm({message:`Excluir ${p.nome}?`,header:'Confirmar exclusão',acceptLabel:'Excluir',rejectLabel:'Cancelar',accept:()=>this.api.excluir(p.id).subscribe({next:()=>{this.msg.add({severity:'success',summary:'Produto excluído'});this.carregar();},error:e=>this.erro(e)})});}
}