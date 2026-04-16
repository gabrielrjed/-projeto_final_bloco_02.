import { Categoria } from '../../categoria/entities/categoria.entity';
export declare class Produto {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    categoria: Categoria;
}
