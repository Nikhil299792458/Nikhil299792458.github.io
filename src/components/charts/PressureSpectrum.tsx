import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { pressureSpectrumData } from "../../data/chartData";

export default function PressureSpectrum() {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-card">
      <div className="mb-4">
        <h3 className="font-serif text-xl font-bold text-ink-950">Example Pressure Spectrum</h3>
        <p className="mt-1 text-sm text-slate-600">Illustrative PSD data for combustion-pressure fluctuation analysis.</p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={pressureSpectrumData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d9d5cb" />
            <XAxis dataKey="frequency" label={{ value: "Frequency (Hz)", position: "insideBottom", offset: -5 }} />
            <YAxis label={{ value: "PSD", angle: -90, position: "insideLeft" }} />
            <Tooltip />
            <Area type="monotone" dataKey="psd" stroke="#c66a2e" fill="#c66a2e" fillOpacity={0.22} name="PSD" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
