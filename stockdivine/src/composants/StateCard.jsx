import "../styles/StateCard.scss";

const StatCard = ({
  title,
  value,
  icon: Icon,
  color,
  background,
  trend,
  description
}) => {
  return (
    <article className="stat-card">

      <div className="stat-card__top">
        <div
          className="stat-card__icon"
          style={{
            color: color,
            backgroundColor: background
          }}
        >
          <Icon size={22} />
        </div>

        {trend && (
          <span className="stat-card__trend">
            {trend}
          </span>
        )}
      </div>

      <div className="stat-card__content">
        <p className="stat-card__title">
          {title}
        </p>

        <h2 className="stat-card__value">
          {value}
        </h2>

        <p className="stat-card__description">
          {description}
        </p>
      </div>

    </article>
  );
};

export default StatCard;