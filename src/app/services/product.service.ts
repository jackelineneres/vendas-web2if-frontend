import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Produto, ProdutoInput } from '../models/models';
@Injectable({providedIn:'root'})
export class ProductService {
 private http=inject(HttpClient); private url='/api/produtos';
 listar() { return this.http.get<Produto[]>(this.url); }
 criar(dados:ProdutoInput) { return this.http.post<Produto>(this.url,dados); }
 atualizar(id:number,dados:ProdutoInput) { return this.http.put<Produto>(`${this.url}/${id}`,dados); }
 excluir(id:number) { return this.http.delete<void>(`${this.url}/${id}`); }
}