
import { useMemo, useState } from "react";

import {
  Activity as ActivityIcon,
  ArrowDownToLine,
  ArrowUpFromLine,
  Search,
  Package
} from "lucide-react";

import initialData from "../data/data.json";
import "../styles/Activity.scss";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChartLine } from '@fortawesome/free-solid-svg-icons'

const Activity = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const products = initialData.products;
  const movements = initialData.movements;

  // Statistiques
  const totalActivities = movements.length;

  const totalEntries = movements.filter(
    movement => movement.type === "entry"
  ).length;

  const totalExits = movements.filter(
    movement => movement.type === "exit"
  ).length;

  // Retrouver le produit associé à un mouvement
  const getProduct = (productId) => {
    return products.find(product => product.id === productId);
  };

  // Filtrer et trier les mouvements
  const filteredMovements = useMemo(() => {
    return [...movements]
      .filter(movement => {
        const product = getProduct(movement.productId);

        const matchesSearch =
          product?.name.toLowerCase().includes(search.toLowerCase()) ||
          movement.note?.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
          filter === "all" || movement.type === filter;

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [movements, products, search, filter]);

  // Formater la date
  const formatDate = (date) => {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    }).format(new Date(date));
  };

  const formatTime = (date) => {
    return new Intl.DateTimeFormat("fr-FR", {
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(date));
  };

  return (
    <div className="activity">

      {/* En-tête */}
      <section className="activity__welcome">
        <div className="activity__title">
            <FontAwesomeIcon icon={faChartLine} className="icon" />
            <h1>Activité</h1>
        </div>
        <p>
            Retrouvez l'ensemble des opérations effectuées
            sur votre inventaire.
        </p>
        
      </section>

      {/* Statistiques */}
      <section className="activity__stats">

        <article className="activity__stat">
          <div className="activity__stat-top">
            <span>Total des activités</span>
            <ActivityIcon size={20} />
          </div>
          <strong>{totalActivities}</strong>
          <p>Opérations enregistrées</p>
        </article>

        <article className="activity__stat">
          <div className="activity__stat-top">
            <span>Entrées de stock</span>
            <ArrowDownToLine size={20} />
          </div>
          <strong>{totalEntries}</strong>
          <p>Opérations d'approvisionnement</p>
        </article>

        <article className="activity__stat">
          <div className="activity__stat-top">
            <span>Sorties de stock</span>
            <ArrowUpFromLine size={20} />
          </div>
          <strong>{totalExits}</strong>
          <p>Opérations de sortie</p>
        </article>

      </section>

      {/* Historique */}
      <section className="activity__history">

        <div className="activity__history-header">
          <div>
            <h2>Historique des activités</h2>
            <p>Suivez les mouvements de votre inventaire.</p>
          </div>

          <span className="activity__count">
            {filteredMovements.length} activité(s)
          </span>
        </div>

        {/* Recherche et filtres */}
        <div className="activity__filters">

          <div className="activity__search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="activity__select"
          >
            <option value="all">Toutes les activités</option>
            <option value="entry">Entrées de stock</option>
            <option value="exit">Sorties de stock</option>
          </select>

        </div>

        {/* Liste des mouvements */}
        <div className="activity__list">

          {filteredMovements.length > 0 ? (

            filteredMovements.map(movement => {
              const product = getProduct(movement.productId);
              const isEntry = movement.type === "entry";

              return (
                <article
                  className="activity__item"
                  key={movement.id}
                >

                  <div className={`activity__item-icon ${
                    isEntry ? "entry" : "exit"
                  }`}>
                    {isEntry
                      ? <ArrowDownToLine size={20} />
                      : <ArrowUpFromLine size={20} />
                    }
                  </div>

                  <div className="activity__item-content">

                    <div className="activity__item-info">

                      <h3>
                        {isEntry
                          ? "Entrée de stock"
                          : "Sortie de stock"}
                      </h3>

                      <p>
                        {product?.name || "Produit inconnu"}
                      </p>

                      {movement.note && (
                        <span className="activity__item-note">
                          {movement.note}
                        </span>
                      )}

                    </div>

                    <div className="activity__item-details">

                      <span className={`activity__badge ${
                        isEntry ? "entry" : "exit"
                      }`}>
                        {isEntry ? "Entrée" : "Sortie"}
                      </span>

                      <strong className={isEntry ? "positive" : "negative"}>
                        {isEntry ? "+" : "-"}
                        {movement.quantity} unités
                      </strong>

                      <div className="activity__date">
                        <span>{formatDate(movement.date)}</span>
                        <span>{formatTime(movement.date)}</span>
                      </div>

                    </div>

                  </div>

                </article>
              );
            })

          ) : (

            <div className="activity__empty">
              <Package size={36} />
              <h3>Aucune activité trouvée</h3>
              <p>
                Essayez de modifier votre recherche ou votre filtre.
              </p>
            </div>

          )}

        </div>

      </section>

    </div>
  );
};

export default Activity;
