interface MetricCardProps {
  titulo: string;
  valor: string;
  subtexto?: string;
  variacao?: "positivo" | "negativo" | "neutro";
}

export function MetricCard({
  titulo,
  valor,
  subtexto,
  variacao = "neutro",
}: MetricCardProps) {
  const coresAcento = {
    positivo: "text-emerald-400",
    negativo: "text-rose-300",
    neutro: "text-slate-300",
  };

  const classeCorAtual = coresAcento[variacao];

  return (
    <div className="bg-[#0F1423] border border-slate-800 p-4 rounded-md min-w-[200px]">
      {/*Titulo do Card */}
      <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
        {titulo}
      </p>

      {/*Valor principal*/}
      <p className={"font-mono text-2xl font-bold mt-1 ${classeCorAtual}"}>
        {valor}
      </p>

      {/*Subtexto opcional*/}
      {subtexto && (
        <p className="text-xs text-slate-500 mt-2 font-mono">{subtexto}</p>
      )}
    </div>
  );
}
