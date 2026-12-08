import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Categoria } from '../models/models';
@Injectable({providedIn:'root'})
export class CategoriaService {
 private http=inject(HttpClient); private url='/api/categorias';
 listar() { return this.http.get<Categoria[]>(this.url); }
 criar(dados:Omit<Categoria,'id'>) { return this.http.post<Categoria>(this.url,dados); }
}