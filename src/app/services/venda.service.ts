import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Venda, VendaInput } from '../models/models';
@Injectable({providedIn:'root'})
export class VendaService {
 private http=inject(HttpClient); private url='/api/vendas';
 listar() { return this.http.get<Venda[]>(this.url); }
 criar(dados:VendaInput) { return this.http.post<Venda>(this.url,dados); }
}