//entrada
export interface StockData {

    ticker: string,
    nome: string,
    precoAtual: number,
    dividendYield: number,
    precoLucro: number,
    dividendoAnualPago: number,
    dividendosMediosPrevisiveis: number,
    precoValorPatrimonial: number,
}

//saida
export interface ProcessedStock {
    ticker: string,
    nome: string,
    precoAtual: number,
    precoTeto: number | null,
    margemSeguranca: number | null,
    scoreOportunidade: number,
    veredito: 'Forte Compra' | 'Aguardar / Neutro' | 'Evitar';
}