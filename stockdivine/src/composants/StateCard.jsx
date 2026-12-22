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

  
    <p className="stat-card__title">
      {title}
    </p>


    {trend && (
  <span
    className={`stat-card__trend ${
      trend.startsWith("-") ? "negative" : "positive"
    }`}
  >
    {trend}
  </span>
)}

  </div>
  <div className="stat-card__content">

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