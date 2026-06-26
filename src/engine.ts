import type { StockData, ProcessedStock } from "./types";

const simularAtrasoDeRede = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function buscarEProcessarAtivos(listaAtivosRaw: StockData[]): Promise<ProcessedStock[]> {
  await simularAtrasoDeRede(1500);

  if (!listaAtivosRaw || listaAtivosRaw.length === 0) {
    throw new Error("Falha na integração");
  }

  return listaAtivosRaw.map(ativo => {
    let scoreDividendYield = 0;
    if (ativo.dividendYield >= 8.0) {
      scoreDividendYield = 4.0;
    } else if (ativo.dividendYield >= 5.0 && ativo.dividendYield < 8.0) {
      scoreDividendYield = 2.0;
    }

    let scorePL = 0;
    if (ativo.precoLucro > 0 && ativo.precoLucro <= 5.0) {
      scorePL = 3.0;
    } else if (ativo.precoLucro > 5.0 && ativo.precoLucro <= 10.0) {
      scorePL = 1.5;
    }

    let scorePVP = 0;
    if (ativo.precoValorPatrimonial > 0 && ativo.precoValorPatrimonial <= 1.0) {
      scorePVP = 3.0;
    } else if (ativo.precoValorPatrimonial > 1.0 && ativo.precoValorPatrimonial <= 1.5) {
      scorePVP = 1.5;
    }

    const scoreOportunidade = Number((scoreDividendYield + scorePL + scorePVP).toFixed(1));

    let precoTeto = null;
    let margemSeguranca = null;
    let veredito: 'Forte Compra' | 'Aguardar / Neutro' | 'Evitar' = 'Aguardar / Neutro';

    if (ativo.dividendosMediosPrevisiveis && ativo.dividendosMediosPrevisiveis > 0) {
      precoTeto = ativo.dividendosMediosPrevisiveis / 0.06;
      const margemBruta = ((precoTeto - ativo.precoAtual) / ativo.precoAtual) * 100;
      margemSeguranca = Number(margemBruta.toFixed(2));

      if (margemSeguranca >= 20.0 && scoreOportunidade >= 7.0) {
        veredito = "Forte Compra";
      } else if (margemSeguranca > 0 && scoreOportunidade >= 5.0) {
        veredito = "Aguardar / Neutro";
      } else {
        veredito = "Evitar";
      }
    }

    return {
      ticker: ativo.ticker,
      nome: ativo.nome,
      precoAtual: ativo.precoAtual,
      scoreOportunidade,
      precoTeto,
      margemSeguranca,
      veredito
    };
  });

}

//valida os dados inseridos
//retorna erro se falhar ou null se passar
export function validarNovoAtivo(ticker: string, preco: number, dy: number): string | null {
  if (!ticker || ticker.trim().length < 4 || ticker.trim().length > 6) {
    return "O ticker deve conter entre 4 a 6 caracteres";
    //limita os caracteres digitados por exempo BBAS3
  }
  //isNaN significa is not a number que vai verificar se o valor é ou não um numero valido
  if (isNaN(dy) || dy < 0) {
    return "O dividendo Yield não pode ser um valor negativo";
  }

  return null;

}