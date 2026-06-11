import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { damkohlerData } from "../../data/chartData";

export default function DamkohlerTrend() {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-card">
      <div className="mb-4">
        <h3 className="font-serif text-xl font-bold text-ink-950">Illustrative Damkohler Trend</h3>
        <p className="mt-1 text-sm text-slate-600">Representative effect of hydrogen enrichment on chemical time and Da.</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={damkohlerData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d9d5cb" />
            <XAxis dataKey="h2" label={{ value: "Hydrogen fraction (%)", position: "insideBottom", offset: -5 }} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="da" stroke="#c66a2e" strokeWidth={3} name="Da" />
            <Line type="monotone" dataKey="tauChem" stroke="#159fd1" strokeWidth={3} name="Normalized tau_chem" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
