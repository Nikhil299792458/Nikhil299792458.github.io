import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { flameSpeedData } from "../../data/chartData";

export default function FlameSpeedComparison() {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-card">
      <div className="mb-4">
        <h3 className="font-serif text-xl font-bold text-ink-950">Illustrative CH4/H2 Flame-Speed Trend</h3>
        <p className="mt-1 text-sm text-slate-600">Dummy representative data; edit in src/data/chartData.ts.</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={flameSpeedData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d9d5cb" />
            <XAxis dataKey="h2" label={{ value: "Hydrogen fraction (%)", position: "insideBottom", offset: -5 }} />
            <YAxis label={{ value: "Normalized S_L", angle: -90, position: "insideLeft" }} />
            <Tooltip />
            <Line type="monotone" dataKey="speed" stroke="#c66a2e" strokeWidth={3} dot={{ r: 4 }} name="Normalized flame speed" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
