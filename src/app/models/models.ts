export interface Categoria { id:number; nome:string; descricao?:string }
export interface Produto { id:number; nome:string; descricao?:string; preco:number; estoque:number; ativo:boolean; categoria:Categoria }
export interface ProdutoInput { nome:string; descricao:string; preco:number; estoque:number; ativo:boolean; categoria:{id:number} }
export interface ItemInput { produto:{id:number}; quantidade:number; precoUnitario:number }
export interface VendaInput { status:string; itens:ItemInput[] }
export interface Venda { id:number; dataVenda:string; status:string; valorTotal:number; itens:(ItemInput & {produto:Produto})[] }