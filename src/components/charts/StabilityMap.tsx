import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { stabilityMapData } from "../../data/chartData";

const series = [
  { key: "H0", color: "#07162f", label: "H0" },
  { key: "H10", color: "#159fd1", label: "H10" },
  { key: "H20", color: "#c66a2e", label: "H20" },
  { key: "H50", color: "#35c7f3", label: "H50" },
];

export default function StabilityMap() {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-card">
      <div className="mb-4">
        <h3 className="font-serif text-xl font-bold text-ink-950">Editable TVC Lean Blowout Map</h3>
        <p className="mt-1 text-sm text-slate-600">Illustrative data for methane-hydrogen blends; replace with measured values.</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={stabilityMapData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d9d5cb" />
            <XAxis dataKey="J" label={{ value: "Momentum flux ratio J", position: "insideBottom", offset: -5 }} />
            <YAxis label={{ value: "LBO phi_c", angle: -90, position: "insideLeft" }} />
            <Tooltip />
            <Legend />
            {series.map((item) => (
              <Line
                key={item.key}
                type="monotone"
                dataKey={item.key}
                stroke={item.color}
                strokeWidth={3}
                dot={{ r: 4 }}
                name={item.label}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
