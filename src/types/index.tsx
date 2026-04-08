export type Categoria = "2D" | "3D";
export type Classificacao = "Livre" | "10 anos" | "12 anos" | "14 anos" | "16 anos";
export interface Movie {
    id: number;
    src: string;
    alt: string;
    titulo: string;
    categoria: Categoria;
    classificacao: Classificacao;
    genero: string;
    duracao: number;
}