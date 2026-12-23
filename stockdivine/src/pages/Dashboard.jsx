import {
  Package,
  Boxes,
  Euro,
  TriangleAlert,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";

import StatCard from "../composants/StateCard.jsx";
import "../styles/Dashboard.scss";

import StockMovementsChart from "../composants/StockMovements.jsx";
import TopSellingProducts from "../composants/TopSelling.jsx";
import initialData from "../data/data.json";


const stats = [
  {
    title: "Total produits",
    value: 24,
    icon: Package,
    color: "#2563EB",
    background: "#DBEAFE",
    trend: "- 2",
    description: "Références enregistrées"
  },
  {
    title: "Quantité en stock",
    value: 482,
    icon: Boxes,
    color: "#059669",
    background: "#D1FAE5",
    trend: "+ 24",
    description: "Unités disponibles"
  },
  {
    title: "Valeur du stock",
    value: "28 750 €",
    icon: Euro,
    color: "#7C3AED",
    background: "#EDE9FE",
    trend: "+ 3 %",
    description: "Valeur de l'inventaire"
  },
  {
    title: "Stock faible",
    value: 3,
    icon: TriangleAlert,
    color: "#EA580C",
    background: "#FFEDD5",
    trend: " ",
    description: "Produits à surveiller"
  }
];

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h2>Bienvenue Admin StockDivine</h2>
      <div className="dashboard__welcome">
        <FontAwesomeIcon icon={faHouse} />
        <p>Tableau de bord</p>
      </div>

      <section className="dashboard__stats">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
          />
        ))}
      </section>
      <div className="dashboard__box">
        <div className="dashboard__chart">
        <StockMovementsChart
          movements={initialData.movements}
        />
        </div>

        <div className="dashboard__chart">
          <TopSellingProducts
            products={initialData.products}
            movements={initialData.movements}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
