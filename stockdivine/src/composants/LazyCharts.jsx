import { lazy, Suspense, useEffect, useRef, useState } from "react";

const StockMovementsChart = lazy(() =>
  import("./StockMovements.jsx")
);

const TopSellingProducts = lazy(() =>
  import("./TopSelling.jsx")
);

const LazyCharts = ({ products, movements }) => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="dashboard__box">
      {isVisible && (
        <Suspense fallback={<p>Chargement des graphiques...</p>}>
          <div className="dashboard__chart">
            <StockMovementsChart movements={movements} />
          </div>

          <div className="dashboard__chart">
            <TopSellingProducts
              products={products}
              movements={movements}
            />
          </div>
        </Suspense>
      )}
    </div>
  );
};

export default LazyCharts;
