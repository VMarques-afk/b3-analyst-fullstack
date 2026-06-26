import { useState, useEffect } from "react";
import { mockStocks } from "./mockData";
import { buscarEProcessarAtivos, validarNovoAtivo } from "./engine";
import { MetricCard } from "./components/MetricCard";
import type { ProcessedStock } from "./types";

function App() {
  //painel principal
  const [pesquisa, setPesquisa] = useState('');
  const [acoes, setAcoes] = useState<ProcessedStock[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<String | null>(null);
  //formulado de cafastro
  const [mostrarForm, setMostrarForm] = useState(false); //controla se o state ta aberto ou fechado
  const [novoTicker, setNovoTicker] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novoPreco, setNovoPreco] = useState("");
  const [novoDY, setNovoDY] = useState("");
  const [novoPL, setNovoPL] = useState("");
  const [novoPVP, setNovoPVP] = useState("");
  const [novoDivMedio, setNovoDivMedio] = useState("");
  const [erroForm, setErroForm] = useState<string | null>(null);
  //lista dados brutos
  const [dadosBrutos, setDadosBrutos] = useState(mockStocks);

  const acoesFiltradas = acoes.filter(acao =>
    acao.ticker.toLowerCase().includes(pesquisa.toLowerCase())
  );

  useEffect(() => {
    async function carregarDadosIniciais() {
      try {
        setCarregando(true);
        setErro(null);
        const respostaApi = await fetch("http://localhost:8080/api/ativos");
        const ativosDoBanco = await respostaApi.json();

        const listParaProcessar = ativosDoBanco.legth > 0 ? ativosDoBanco : mockStocks;

        const resultado = await buscarEProcessarAtivos(listParaProcessar);
        setAcoes(resultado);
      } catch (err: any) {
        setErro(err.message || "Erro ao conectar com o servidor java");
      } finally {
        setCarregando(false);
      }
    }
    carregarDadosIniciais();
  }, [dadosBrutos]);

  const lidarComCadastro = (e: React.FormEvent) => {
    e.preventDefault();
    setErroForm(null);
    //lista valoress
    const preco = parseFloat(novoPreco);
    const dy = parseFloat(novoDY);
    const pl = parseFloat(novoPL) || 0;
    const pvp = parseFloat(novoPVP) || 0;
    const divMedio = parseFloat(novoDivMedio) || 0;
    //lista erro
    const erroValidacao = validarNovoAtivo(novoTicker, preco, dy);

    if (erroValidacao) {
      setErroForm(erroValidacao);
      return;
    }

    //monta o objeto bruto
    const novoAtivoRaw = {
      ticker: novoTicker.toUpperCase().trim(),
      nome: novoNome.trim() || "Empressa Cadastrada Localmente",
      precoAtual: preco,
      dividendYield: dy,
      precoLucro: pl,
      precoValorPatrimonial: pvp,
      dividendoAnualPago: divMedio,
      dividendosMediosPrevisiveis: divMedio
    };


    //atualiza o estado de dados brutos
    setDadosBrutos([...dadosBrutos, novoAtivoRaw]); //(...) Sintaxe de espalhamento ou Spread syntax permite que um objeto iteravel
    //como uma expressão de array ou string seja expandido para ser usado onde zero ou mais argumentos são esperados

    //limpa os campos do formulario
    setNovoTicker('');
    setNovoNome('');
    setNovoPreco('');
    setNovoDY('');
    setNovoPL('');
    setNovoPVP('');
    setNovoDivMedio('');
    setMostrarForm(false);

    fetch("http://localhost:8080/api/ativos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novoAtivoRaw)
    })
      .then(resposta => {
        if (!resposta.ok) console.error("Erro ao salvar no servidor");
        else console.log("Ativo gravado com sucesso");
      })
      .catch(erroNet => console.error("Servidor java offline", erroNet));
  }

  return (
    <div className="bg-[#0A0B0E] text-slate-100 min-h-screen p-6 font-sans">
      <div className="border-b border-slate-800 pb-4 mb-6 flex flex-col 
      md:flex-row justify-between items-start 
      md:items-center gap-4">
        <h1 className="text-2x1 font-bold font-mono tracking-wider">
          B3 ANALYST v1
        </h1>
      </div>

      {/*painel tatico de cadastro de ativos*/}
      <div className="mb-8 border border-slate-800 bg-[#0F1423]/30 rounded-lg p-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-mono text-sm font-bold text-slate-300">Novo ativo na planilha</h3>
            <p className="text-xs text-slate-500">Adicione cotações locais para processamento do score em tempo real.</p>
          </div>
          <button
            onClick={() => setMostrarForm(!mostrarForm)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs px-4 py-2 rounded transition-colors"
          >
            {mostrarForm ? "fechar painel" : " abrir formulario"}
          </button>
        </div>

        {/*formulario condicional so aparece se o mostrarForm for true */}
        {mostrarForm && (
          <form onSubmit={lidarComCadastro} className="mt-6 pt-6 border-t border-slate-800/60 space-y-4">

            {erroForm && (
              <p className="text-red-400 font-mono text-xs bg-red-950/20 border border-red-900/50 p-2 rounded">
                {erroForm}
              </p>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-slate-400 font-mono text-xs mb-1">ticker </label>
                <input type="text"
                  placeholder="EX: PETR4"
                  value={novoTicker}
                  onChange={e => setNovoTicker(e.target.value)} required
                  className="w-full bg-[#0A0B0E] border border-slate-800 rounded px-3 py-1.5 font-mono text-sm 
                  focus:outline-none 
                  focus:border-emerald-500 text-slate-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 font-mono text-xs mb-1">Nome da Empresa </label>
              <input type="text"
                placeholder="EX: Petrobras S.A."
                value={novoNome}
                onChange={e => setNovoNome(e.target.value)} //required só quando for obrigatorio
                className="w-full bg-[#0A0B0E] border border-slate-800 rounded px-3 py-1.5 font-mono text-sm 
                  focus:outline-none 
                  focus:border-emerald-500 text-slate-200"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono text-xs mb-1">Preço atual(R$) </label>
              <input type="number"
                step="0.01" placeholder="0.00"
                value={novoPreco}
                onChange={e => setNovoPreco(e.target.value)} required
                className="w-full bg-[#0A0B0E] border border-slate-800 rounded px-3 py-1.5 font-mono text-sm 
                  focus:outline-none 
                  focus:border-emerald-500 text-slate-200"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono text-xs mb-1">Dividend Yield (%)</label>
              <input type="number" step="0.01"
                placeholder="0.00"
                value={novoDY}
                onChange={e => setNovoDY(e.target.value)} required
                className="w-full bg-[#0A0B0E] border border-slate-800 rounded px-3 py-1.5 font-mono text-sm 
                  focus:outline-none 
                  focus:border-emerald-500 text-slate-200"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono text-xs mb-1">Preço / Lucro </label>
              <input type="number"
                step="0.01" placeholder="0.00"
                value={novoPL}
                onChange={e => setNovoPL(e.target.value)}
                className="w-full bg-[#0A0B0E] border border-slate-800 rounded px-3 py-1.5 font-mono text-sm 
                  focus:outline-none 
                  focus:border-emerald-500 text-slate-200"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono text-xs mb-1">Preço / VP (P/VP)</label>
              <input type="number" step="0.01"
                placeholder="0.00"
                value={novoPVP}
                onChange={e => setNovoPVP(e.target.value)}
                className="w-full bg-[#0A0B0E] border border-slate-800 rounded px-3 py-1.5 font-mono text-sm 
                  focus:outline-none 
                  focus:border-emerald-500 text-slate-200"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono text-xs mb-1">Div. Médio Previsivel (R$) </label>
              <input type="number" step="0.01"
                placeholder="0.00"
                value={novoDivMedio}
                onChange={e => setNovoDivMedio(e.target.value)}
                className="w-full bg-[#0A0B0E] border border-slate-800 rounded px-3 py-1.5 font-mono text-sm 
                  focus:outline-none 
                  focus:border-emerald-500 text-slate-200" />
            </div>

            <div className="flex items-end">
              <button type="submit"
                className="w-full bg-emerald-600 
                hover:bg-emerald-500 text-slate-900 font-mono font-bold text-xs py-2.5 rounded transition-colors">
                Salvar Ativo
              </button>
            </div>
          </form>
        )}
      </div>

      {
        !carregando && !erro && (
          <div className="w-full md: w-80">
            <input
              type="text"
              placeholder="Buscar por ticker"
              value={pesquisa}
              onChange={(e) => setPesquisa(e.target.value)}
              className="w-full bg-[#0F1423] border border-slate-800 rounded-md px-4 font-mono text-sm 
              focus:outline-none 
              focus:border-emerald-500 text-slate-100 placeholder-slate-500"
            />
          </div>
        )
      }

      {
        carregando && (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <div className="w-8 h-8 border-4 border-t-emerald-500 border-slate-500 border-slate-800 rounded-full animate-spin"></div>
            <p className="text-slate-400 font-mono text-sm animate-pulse">
              Conectando a API da B3 e computando scores táticos....
            </p>
          </div>
        )
      }

      {
        erro && !carregando && (
          <div className="border border-red-900/50 bg-red-950/20 rounded-lg p-6 max-w-xl mx-auto mt-12 text-center">
            <p className="text-red-400 font-mono text-sm font-bold mb-2"> ERRO_INTEGRATION_FAIL</p>
            <p className="text-slate-300 text-sm font-mono">{erro}</p>
          </div>
        )
      }

      {
        carregando && !erro && (
          <div className="space-y-8">
            {acoesFiltradas.length === 0 ? (
              <p className="text-slate-500 font-mono text-sm text-center py-12 border border-dashed border-slate-800 rounded-lg">
                Nenhum ativo encontrado para "{pesquisa}"
              </p>
            ) : (
              acoesFiltradas.map(acao => (
                <div key={acao.ticker} className="bg-[#0F1423]/50 border border-slate-800 p-6 rounded-lg">
                  <div className="flex justify-between items-center mb-4">
                  </div>
                  <h2 className="text-xl font-bold font-mono text-emerald-400">{acao.ticker}</h2>
                  <p className="text-xs text-slate-400">{acao.nome}</p>
                  <div className="text-right">
                    <span className="text-xs text-slate-500 font-mono">Score:</span>
                    <p className="text-lg font-bold font-mono">{acao.scoreOportunidade}/10</p>
                  </div>

                  <div className="grid grid-cols-1 md:cols-3 gap-4">
                    <MetricCard
                      titulo="Preco Total"
                      valor={"R$ " + acao.precoAtual.toFixed(2)}
                      variacao="neutro"
                    />

                    <MetricCard
                      titulo="Preco Teto"
                      valor={acao.precoTeto ? "R$ " + acao.precoTeto.toFixed(2) : 'N/A'}
                      variacao="neutro"
                    />

                    <MetricCard
                      titulo="Margem de Segurança"
                      valor={acao.margemSeguranca + "%"}
                      subtexto="{acao.veredito}"
                      variacao={acao.margemSeguranca && acao.margemSeguranca > 0 ? 'positivo' : 'negativo'}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        )
      }
    </div>
  );
}

export default App;