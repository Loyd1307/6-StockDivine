
import {
  Package,
  Boxes,
  Euro,
  TriangleAlert,
} from "lucide-react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";

import StatCard from "../composants/StateCard.jsx";
import StockMovementsChart from "../composants/StockMovements.jsx";
import TopSellingProducts from "../composants/TopSelling.jsx";

import initialData from "../data/data.json";
import "../styles/Dashboard.scss";

const Dashboard = () => {
  // Récupération des données
  const products = initialData.products || [];
  const movements = initialData.movements || [];

  // Calcul des statistiques
  const totalProducts = products.length;

  const totalQuantity = products.reduce(
    (total, product) => total + Number(product.quantity || 0),
    0
  );

  const stockValue = products.reduce(
    (total, product) =>
      total + Number(product.price || 0) * Number(product.quantity || 0),
    0
  );

  const lowStock = products.filter(
    product => Number(product.quantity || 0) <= Number(product.minStock || 0)
  ).length;

  // Formatage du prix en euros
  const formatPrice = (value) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR"
    }).format(value);
  };

  // Statistiques du dashboard
  const stats = [
    {
      title: "Total produits",
      value: totalProducts,
      icon: Package,
      color: "#2563EB",
      background: "#DBEAFE",
      trend: "—",
      description: "Références enregistrées"
    },
    {
      title: "Quantité en stock",
      value: totalQuantity,
      icon: Boxes,
      color: "#059669",
      background: "#D1FAE5",
      trend: "—",
      description: "Unités disponibles"
    },
    {
      title: "Valeur du stock",
      value: formatPrice(stockValue),
      icon: Euro,
      color: "#7C3AED",
      background: "#EDE9FE",
      trend: "—",
      description: "Valeur de l'inventaire"
    },
    {
      title: "Stock faible",
      value: lowStock,
      icon: TriangleAlert,
      color: "#EA580C",
      background: "#FFEDD5",
      trend: "—",
      description: "Produits à surveiller"
    }
  ];

  return (
    <div className="dashboard">

      <h2>Bienvenue Admin StockDivine</h2>

      <div className="dashboard__welcome">
        <FontAwesomeIcon icon={faHouse} />
        <p>Tableau de bord</p>
      </div>

      {/* Statistiques */}
      <section className="dashboard__stats">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
          />
        ))}
      </section>

      {/* Graphiques */}
      <div className="dashboard__box">

        <div className="dashboard__chart">
          <StockMovementsChart
            movements={movements}
          />
        </div>

        <div className="dashboard__chart">
          <TopSellingProducts
            products={products}
            movements={movements}
          />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
