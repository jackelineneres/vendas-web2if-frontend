# Sistema de Vendas - Frontend

Frontend Angular + PrimeNG para integração com a API Spring Boot do sistema de vendas.

## Instalação

```bash
npm install
```

## Execução

Inicie primeiro o backend na porta 8085 e depois execute:

```bash
ng serve --proxy-config proxy.conf.json
```

Acesse http://localhost:4200.

## Recursos

- Listagem e cadastro de categorias
- Listagem, cadastro, edição e exclusão de produtos
- Carrinho de vendas e cálculo do total
- Finalização e histórico de vendas

## API

As chamadas para `/api` são redirecionadas pelo proxy para `http://localhost:8085`.

## Stack

Angular 19, PrimeNG 19, PrimeIcons e HttpClient.
