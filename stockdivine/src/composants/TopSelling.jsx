import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine } from "@fortawesome/free-solid-svg-icons";

const TopSellingProducts = ({ products, movements }) => {

  // Calculer les quantités vendues par produit
  const chartData = products
    .map(product => {
      const totalSold = movements
        .filter(movement =>
          movement.productId === product.id &&
          movement.type === "exit"
        )
        .reduce((total, movement) => total + movement.quantity, 0);

      return {
        name: product.name,
        ventes: totalSold
      };
    })
    // Trier du plus vendu au moins vendu
    .sort((a, b) => b.ventes - a.ventes)
    // Garder les 5 premiers
    .slice(0, 5)
    // Inverser pour afficher le premier en haut
    .reverse();

  return (
    <div className="top-selling">
        <div className="stock-chart-title">
            <FontAwesomeIcon icon={faChartLine} />
            <p>Top 5 des produits les plus vendus</p>
        </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 10, right: 20, left: 20, bottom: 10 }}
        >

          <CartesianGrid strokeDasharray="3 3" horizontal={false} />

          <XAxis type="number" allowDecimals={false} />

          <YAxis
            type="category"
            dataKey="name"
            width={120}
            tick={{ fontSize: 12 }}
          />

          <Tooltip />

          <Bar
            dataKey="ventes"
            fill="#4F46E5"
            radius={[0, 5, 5, 0]}
            barSize={24}
          />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
};

export default TopSellingProducts;
