'use client';

import { useMemo, useState } from 'react';

const CARTA = [
  { credito: 260000, reduzida222: 1040, cheia222: 1625.62, reduzida202: 1116.54, cheia202: 1760.36, reduzida182: 1210.14, cheia182: 1924.73 },
  { credito: 280000, reduzida222: 1120, cheia222: 1750.67, reduzida202: 1202.43, cheia202: 1895.77, reduzida182: 1303.23, cheia182: 2072.78 },
  { credito: 300000, reduzida222: 1200, cheia222: 1875.72, reduzida202: 1288.32, cheia202: 2031.18, reduzida182: 1396.32, cheia182: 2220.84 },
  { credito: 320000, reduzida222: 1280, cheia222: 2000.77, reduzida202: 1374.21, cheia202: 2166.59, reduzida182: 1489.41, cheia182: 2368.90 },
  { credito: 340000, reduzida222: 1360, cheia222: 2125.82, reduzida202: 1460.10, cheia202: 2302.00, reduzida182: 1582.50, cheia182: 2516.95 },
  { credito: 360000, reduzida222: 1440, cheia222: 2250.86, reduzida202: 1545.99, cheia202: 2437.42, reduzida182: 1675.58, cheia182: 2665.01 },
  { credito: 380000, reduzida222: 1520, cheia222: 2375.91, reduzida202: 1631.87, cheia202: 2572.83, reduzida182: 1768.67, cheia182: 2813.06 },
  { credito: 400000, reduzida222: 1600, cheia222: 2500.96, reduzida202: 1717.76, cheia202: 2708.24, reduzida182: 1861.76, cheia182: 2961.12 },
  { credito: 420000, reduzida222: 1680, cheia222: 2626.01, reduzida202: 1803.65, cheia202: 2843.65, reduzida182: 1954.85, cheia182: 3109.18 },
  { credito: 440000, reduzida222: 1760, cheia222: 2751.06, reduzida202: 1889.54, cheia202: 2979.06, reduzida182: 2047.94, cheia182: 3257.23 },
  { credito: 460000, reduzida222: 1840, cheia222: 2876.10, reduzida202: 1975.42, cheia202: 3114.48, reduzida182: 2141.02, cheia182: 3405.29 },
  { credito: 480000, reduzida222: 1920, cheia222: 3001.15, reduzida202: 2061.31, cheia202: 3249.89, reduzida182: 2234.11, cheia182: 3553.34 },
];

const CREDIT_OPTIONS = [260000,280000,300000,320000,340000,360000,380000,400000,420000,440000,460000,480000];
const EMBUTIDO_OPTIONS = [0, 30, 50];
const WHATSAPP = "5543996742339";

function brl(v){
  return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v || 0);
}
function pct(v){
  return `${(v * 100).toFixed(2).replace(".", ",")}%`;
}
function buscarTabela(totalCartas, prazo, tipo) {
  const linha = CARTA.find((r) => r.credito === totalCartas);
  if (!linha) return 0;
  if (prazo === 222 && tipo === "reduzida") return linha.reduzida222;
  if (prazo === 222 && tipo === "cheia") return linha.cheia222;
  if (prazo === 202 && tipo === "reduzida") return linha.reduzida202;
  if (prazo === 202 && tipo === "cheia") return linha.cheia202;
  if (prazo === 182 && tipo === "reduzida") return linha.reduzida182;
  return linha.cheia182;
}
function MetricCard({ label, value, highlight, green, blue }) {
  let color = "#f8fafc";
  if (green) color = "#86efac";
  if (blue) color = "#7dd3fc";
  return (
    <div style={{
      background: highlight
        ? "linear-gradient(180deg, rgba(25,41,71,0.98), rgba(11,19,34,1))"
        : "linear-gradient(180deg, rgba(10,18,32,1), rgba(8,14,26,1))",
      border: highlight
        ? "1px solid rgba(245,215,160,0.22)"
        : "1px solid rgba(148,163,184,0.12)",
      borderRadius: 20,
      padding: 18,
      boxShadow: highlight ? "0 16px 35px rgba(245,215,160,0.10)" : "0 8px 24px rgba(0,0,0,0.18)",
      minHeight: 112,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }}>
      <div style={{ fontSize: 12, color: "#8fa5c3", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: highlight ? 30 : 24, fontWeight: 900, color, lineHeight: 1.15 }}>{value}</div>
    </div>
  );
}

export default function Home(){
  const [valorCarta, setValorCarta] = useState(400000);
  const [prazo, setPrazo] = useState(222);
  const [mesContemplacao, setMesContemplacao] = useState(1);
  const [lanceDinheiro, setLanceDinheiro] = useState(0);
  const [percLanceEmbutido, setPercLanceEmbutido] = useState(0);
  const inccAnual = 0.06;

  const totalCartas = valorCarta;
  const lanceEmbutido = totalCartas * (percLanceEmbutido / 100);
  const parcelaReduzida = buscarTabela(totalCartas, prazo, "reduzida");
  const parcelaCheia = buscarTabela(totalCartas, prazo, "cheia");

  const rendaTradicionalImovel = valorCarta * 0.004;
  const rendaTemporadaImovel = valorCarta * 0.01;

  const saidas = useMemo(() => {
    if (!parcelaReduzida || !parcelaCheia || mesContemplacao < 1) {
      return {
        creditoReceber: 0, valorInvestido: 0, parcelaAteContemplacao: 0, parcelaPosContemplacao: 0,
        rendaTradicional: 0, rendaTemporada: 0, valorVendaCarta: 0,
        ganhoVenda: 0, ganhoVendaPct: 0, alavancagemMultiplicador: 0,
      };
    }

    let valorMaisIncc = parcelaReduzida;
    let cheiaMaisIncc = parcelaCheia;
    let creditoCorrigido = totalCartas;
    let valorInvestido = 0;
    let diferencaAcumulada = 0;

    for (let mes = 1; mes <= prazo; mes++) {
      const aplicarIncc = mes > 1 && (mes - 1) % 12 === 0;
      if (aplicarIncc) {
        valorMaisIncc *= (1 + inccAnual);
        cheiaMaisIncc *= (1 + inccAnual);
        creditoCorrigido *= (1 + inccAnual);
      }

      valorInvestido += valorMaisIncc;
      diferencaAcumulada += (cheiaMaisIncc - valorMaisIncc);

      const baseSaldoDevedor = creditoCorrigido - lanceEmbutido;
      const proporcaoSaldo = creditoCorrigido > 0 ? baseSaldoDevedor / creditoCorrigido : 0;
      const parcelaPosContemplacao =
        mes < prazo
          ? (cheiaMaisIncc * proporcaoSaldo) + (diferencaAcumulada / Math.max(1, prazo - mes))
          : (cheiaMaisIncc * proporcaoSaldo);

      if (mes === mesContemplacao) {
        const valorInvestidoTotal = valorInvestido + lanceDinheiro;
        const creditoLiquido = creditoCorrigido - lanceEmbutido;
        const rendaTradicional = creditoLiquido * 0.004;
        const rendaTemporada = creditoLiquido * 0.01;
        const valorVendaCarta = creditoLiquido * 0.20;
        const ganhoVenda = valorVendaCarta - valorInvestidoTotal;
        const ganhoVendaPct = valorInvestidoTotal > 0 ? ganhoVenda / valorInvestidoTotal : 0;
        const alavancagemMultiplicador = valorInvestidoTotal > 0 ? creditoLiquido / valorInvestidoTotal : 0;

        return {
          creditoReceber: creditoLiquido,
          valorInvestido: valorInvestidoTotal,
          parcelaAteContemplacao: valorMaisIncc,
          parcelaPosContemplacao,
          rendaTradicional,
          rendaTemporada,
          valorVendaCarta,
          ganhoVenda,
          ganhoVendaPct,
          alavancagemMultiplicador,
        };
      }
    }

    return {
      creditoReceber: 0, valorInvestido: 0, parcelaAteContemplacao: 0, parcelaPosContemplacao: 0,
      rendaTradicional: 0, rendaTemporada: 0, valorVendaCarta: 0,
      ganhoVenda: 0, ganhoVendaPct: 0, alavancagemMultiplicador: 0,
    };
  }, [parcelaReduzida, parcelaCheia, mesContemplacao, prazo, totalCartas, lanceDinheiro, lanceEmbutido]);

  const mensagem = `Olá, analisei uma simulação na Patrion Asset.

• Crédito líquido: ${brl(saidas.creditoReceber)}
• Valor investido: ${brl(saidas.valorInvestido)}
• Parcela até a contemplação: ${brl(saidas.parcelaAteContemplacao)}
• Parcela pós contemplação: ${brl(saidas.parcelaPosContemplacao)}
• Renda mensal estimada: ${brl(saidas.rendaTradicional)}
• Ganho potencial na venda: ${brl(saidas.ganhoVenda)} (${pct(saidas.ganhoVendaPct)})

Quero estruturar essa estratégia para o meu caso.`;

  const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

  const inputStyle = {
    width: "100%",
    background: "linear-gradient(180deg, #0b1526, #08111f)",
    color: "#f8fafc",
    border: "1px solid rgba(148,163,184,0.16)",
    borderRadius: 14,
    padding: "13px 14px",
    fontSize: 15,
    boxSizing: "border-box",
    outline: "none",
  };

  return (
    <main style={{
      minHeight:"100vh",
      padding:24,
      color:"#fff",
      background:"radial-gradient(circle at top, rgba(25,43,76,0.95) 0%, rgba(12,21,39,1) 35%, rgba(5,12,24,1) 100%)"
    }}>
      <div style={{ maxWidth:1220, margin:"0 auto", display:"grid", gap:22 }}>
        <section style={{
          padding:"38px 30px 34px",
          borderRadius:28,
          background:"linear-gradient(135deg, rgba(17,29,52,0.98), rgba(7,13,25,1))",
          border:"1px solid rgba(245,215,160,0.18)",
          boxShadow:"0 32px 90px rgba(0,0,0,0.34)",
          textAlign:"center"
        }}>
          <img src="/logo.png" alt="Patrion Asset" style={{ width:250, maxWidth:"70%", display:"block", margin:"0 auto 22px" }} />
          <h1 style={{ margin:"0 0 12px", fontSize:44, lineHeight:1.04 }}>
            Simule aqui seu investimento e descubra sua renda passiva, seu ganho potencial e sua alavancagem patrimonial.
          </h1>
          <p style={{ margin:0, color:"#b5c7df", fontSize:18, lineHeight:1.65, maxWidth:920, marginInline:"auto" }}>
            A Patrion Asset transforma números em estratégia patrimonial clara, visual e orientada para decisão.
          </p>
        </section>

        <div style={{ display:"grid", gridTemplateColumns:"1.05fr 0.95fr", gap:22 }}>
          <section style={{ padding:24, borderRadius:24, background:"linear-gradient(180deg, rgba(11,19,34,1), rgba(8,14,26,1))", border:"1px solid rgba(255,255,255,0.06)", boxShadow:"0 16px 45px rgba(0,0,0,0.22)" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              <div>
                <div style={{ marginBottom:8, color:"#e7eef9", fontWeight:700 }}>Valor da carta</div>
                <select style={inputStyle} value={valorCarta} onChange={e=>setValorCarta(Number(e.target.value))}>
                  {CREDIT_OPTIONS.map(v => <option key={v} value={v}>{brl(v)}</option>)}
                </select>
              </div>

              <div>
                <div style={{ marginBottom:8, color:"#e7eef9", fontWeight:700 }}>Prazo</div>
                <select style={inputStyle} value={prazo} onChange={e=>setPrazo(Number(e.target.value))}>
                  <option value={222}>222 meses</option>
                  <option value={202}>202 meses</option>
                  <option value={182}>182 meses</option>
                </select>
              </div>

              <div style={{ gridColumn:"1 / span 2" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                  <div style={{ color:"#e7eef9", fontWeight:700 }}>Mês da contemplação</div>
                  <div style={{ color:"#f5d7a0", fontWeight:800 }}>{mesContemplacao}</div>
                </div>
                <input
                  type="range"
                  min="1"
                  max={prazo}
                  step="1"
                  value={mesContemplacao}
                  onChange={e=>setMesContemplacao(Number(e.target.value))}
                  style={{ width:"100%" }}
                />
                <div style={{ marginTop:8, color:"#8fa5c3", fontSize:13 }}>
                  Arraste a barra para atualizar automaticamente os valores da simulação.
                </div>
              </div>

              <div>
                <div style={{ marginBottom:8, color:"#e7eef9", fontWeight:700 }}>Lance em dinheiro</div>
                <input style={inputStyle} type="number" value={lanceDinheiro} onChange={e=>setLanceDinheiro(Number(e.target.value)||0)} />
              </div>

              <div>
                <div style={{ marginBottom:8, color:"#e7eef9", fontWeight:700 }}>Lance embutido</div>
                <select style={inputStyle} value={percLanceEmbutido} onChange={e=>setPercLanceEmbutido(Number(e.target.value))}>
                  {EMBUTIDO_OPTIONS.map(v => <option key={v} value={v}>{v}%</option>)}
                </select>
              </div>
            </div>
          </section>

          <section style={{ padding:24, borderRadius:24, background:"linear-gradient(180deg, rgba(11,19,34,1), rgba(8,14,26,1))", border:"1px solid rgba(255,255,255,0.06)", display:"grid", gap:14, boxShadow:"0 16px 45px rgba(0,0,0,0.22)" }}>
            <MetricCard label="Crédito líquido" value={brl(saidas.creditoReceber)} highlight />
            <MetricCard label="Valor investido" value={brl(saidas.valorInvestido)} />
            <MetricCard label="Parcela até a Contemplação" value={brl(saidas.parcelaAteContemplacao)} />
            <MetricCard label="Parcela pós contemplação" value={brl(saidas.parcelaPosContemplacao)} />
            <MetricCard label="Ganho Potencial na Venda da Carta Contemplada" value={`${brl(saidas.ganhoVenda)} • ${pct(saidas.ganhoVendaPct)}`} highlight green />
            <MetricCard label="Alavancagem patrimonial" value={`${saidas.alavancagemMultiplicador.toFixed(1).replace(".", ",")}x`} />
          </section>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:22 }}>
          <section style={{ padding:24, borderRadius:24, background:"linear-gradient(180deg, rgba(17,29,52,0.98), rgba(7,13,25,1))", border:"1px solid rgba(125,211,252,0.18)", boxShadow:"0 20px 50px rgba(0,0,0,0.26)" }}>
            <MetricCard label="Renda passiva com locação tradicional" value={brl(rendaTradicionalImovel)} highlight green />
            <div style={{ marginTop:10, color:"#b5c7df", fontSize:14, lineHeight:1.65 }}>
              Estimativa destacada considerando <strong>{brl(valorCarta)}</strong> como valor do imóvel em locação tradicional.
            </div>
          </section>

          <section style={{ padding:24, borderRadius:24, background:"linear-gradient(180deg, rgba(17,29,52,0.98), rgba(7,13,25,1))", border:"1px solid rgba(125,211,252,0.18)", boxShadow:"0 20px 50px rgba(0,0,0,0.26)" }}>
            <MetricCard label="Renda passiva com locação por temporada" value={brl(rendaTemporadaImovel)} highlight blue />
            <div style={{ marginTop:10, color:"#b5c7df", fontSize:14, lineHeight:1.65 }}>
              Estimativa destacada considerando <strong>{brl(valorCarta)}</strong> como valor do imóvel em modelo de temporada.
            </div>
          </section>
        </div>

        <section style={{ padding:26, borderRadius:24, background:"linear-gradient(135deg, rgba(17,29,52,0.98), rgba(7,13,25,1))", border:"1px solid rgba(245,215,160,0.18)", boxShadow:"0 22px 60px rgba(0,0,0,0.28)" }}>
          <div style={{ color:"#f5d7a0", fontSize:12, fontWeight:800, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>
            Hora de avançar com a Patrion Asset
          </div>
          <div style={{ display:"grid", gap:12 }}>
            <div style={{ fontSize:30, fontWeight:900, color:"#f8fafc" }}>
              Se este cenário faz sentido para você, o próximo passo é estruturar a melhor estratégia.
            </div>
            <div style={{ color:"#cbd5e1", fontSize:16, lineHeight:1.7 }}>
              Você já visualizou patrimônio, parcela, renda passiva e ganho potencial. Agora fale com a Patrion Asset e transforme essa simulação em decisão.
            </div>
          </div>

          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            style={{
              display:"block",
              marginTop:20,
              textAlign:"center",
              background:"linear-gradient(135deg, #f5d7a0, #caa35f)",
              color:"#07111f",
              padding:"18px 20px",
              borderRadius:16,
              fontWeight:900,
              fontSize:17,
              textDecoration:"none",
              boxShadow:"0 14px 36px rgba(245,215,160,0.20)"
            }}
          >
            Quero estruturar essa estratégia com a Patrion Asset
          </a>

          <div style={{ marginTop:12, color:"#8fa5c3", fontSize:13 }}>
            Ao clicar, o WhatsApp abre com sua simulação preenchida.
          </div>
        </section>
      </div>
    </main>
  );
}
