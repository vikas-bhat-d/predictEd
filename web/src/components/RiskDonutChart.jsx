import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function RiskDonutChart({ COLORS, pieData }) {
  const resolvedColors = COLORS.map((c) =>
    c.startsWith("var(")
      ? getComputedStyle(document.documentElement)
          .getPropertyValue(c.replace("var(", "").replace(")", ""))
          .trim()
      : c
  );
  
  console.log(resolvedColors)
  return (
    <div style={{ width: "100%", height: 300 }}>
      <PieChart width={300} height={300}>
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          innerRadius={70}
          outerRadius={100}
          paddingAngle={3}
          dataKey="value"
          label
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={resolvedColors[index % resolvedColors.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
