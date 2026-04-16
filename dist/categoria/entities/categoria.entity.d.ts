import { Produto } from "../../produto/entities/produto.entity";
export declare class Categoria {
    id: number;
    nome: string;
    descricao: string;
    produto: Produto[];
}
