import type { StockData } from './types';

export const mockStocks: StockData[] = [
{
    ticker: 'BBAS3',
    nome: 'Banco do Brasil S.A.',
    precoAtual: 28.50,
    dividendYield: 0.095, // 9.5%
    dividendoAnualPago: 4.50,
    precoLucro: 4.2
  },
  {
    ticker: 'TAEE11',
    nome: 'Taesa Transmissora Aliança',
    precoAtual: 35.00,
    dividendYield: 0.09, // 9.0%
    dividendoAnualPago: 3.15,
    precoLucro: 9.8
  },
  {
    ticker: 'VALE3',
    nome: 'Vale S.A.',
    precoAtual: 62.00,
    dividendYield: 0.055, // 5.5%
    dividendoAnualPago: 2.80,
    precoLucro: 12.5
  }
];