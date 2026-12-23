import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

import "../styles/StockMovements.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine } from "@fortawesome/free-solid-svg-icons";

const StockMovementsChart = ({ movements }) => {

  // Générer les 7 derniers jours
  const chartData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    const dateKey = `${year}-${month}-${day}`;

    const entries = movements
      .filter(m => m.date.slice(0, 10) === dateKey && m.type === "entry")
      .reduce((total, m) => total + m.quantity, 0);

    const exits = movements
      .filter(m => m.date.slice(0, 10) === dateKey && m.type === "exit")
      .reduce((total, m) => total + m.quantity, 0);

    return {
      date: `${day}/${month}`,
      entries,
      exits
    };
  });

  return (
    <>
    <div className="stock-chart-title">
        <FontAwesomeIcon icon={faChartLine} />
        <p>Activité des 7 derniers jours</p>
    </div>
    <div className="stock-chart">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis allowDecimals={false} />

          <Tooltip />

          <Legend
            formatter={(value) =>
              value === "entries" ? "Entrées" : "Sorties"
            }
          />

          <Bar
            dataKey="entries"
            fill="#16A34A"
            radius={[4, 4, 0, 0]}
          />

          <Bar
            dataKey="exits"
            fill="#DC2626"
            radius={[4, 4, 0, 0]}
          />

        </BarChart>
      </ResponsiveContainer>

    </div>
    </>
  );
};

export default StockMovementsChart;
