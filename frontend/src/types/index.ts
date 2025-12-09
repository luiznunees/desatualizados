export interface Property {
    id: string;
    endereco: string;
    quadra: string;
    lote: string;
    proprietario: string;
    dias_desatualizado: number;
}

export interface User {
    id: string;
    nome: string;
    email: string;
    role: 'admin' | 'corretor';
}
