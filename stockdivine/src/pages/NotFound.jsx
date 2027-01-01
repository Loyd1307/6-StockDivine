
import { Link } from "react-router";
import { PackageSearch, ArrowLeft, Home } from "lucide-react";

import "../styles/NotFound.scss";

const NotFound = () => {
  return (
    <section className="not-found">

      <div className="not-found__content">

        <div className="not-found__icon">
          <PackageSearch size={64} />
        </div>

        <span className="not-found__code">
          ERREUR 404
        </span>

        <h1>Oups ! Page introuvable</h1>

        <p>
          La page que vous recherchez n'existe pas,
          a été déplacée ou n'est plus disponible.
        </p>

        <div className="not-found__actions">

          <Link to="/dashboard" className="not-found__button">
            <Home size={18} />
            Retour au tableau de bord
          </Link>

          <button
            className="not-found__back"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={17} />
            Page précédente
          </button>

        </div>

      </div>

      <span className="not-found__decoration">
        404
      </span>

    </section>
  );
};

export default NotFound;
