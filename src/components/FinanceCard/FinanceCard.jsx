import "./FinanceCard.scss";

function FinanceCard({ transaction, onDelete }) {
  const { id, description, type, value } = transaction;
  const isEntrada = type === "Entrada";

  return (
    <li
      className={`finance-card ${
        isEntrada ? "finance-card--entrada" : "finance-card--despesa"
      }`}
    >
      <div className="finance-card__info">
        <strong className="finance-card__description">{description}</strong>
        <span className="finance-card__type">{type}</span>
      </div>
      <div className="finance-card__actions">
        <span className="finance-card__value">
          R$ {value.toFixed(2).replace(".", ",")}
        </span>
        <button
          className="finance-card__delete"
          type="button"
          onClick={() => onDelete(id)}
        >
          Excluir
        </button>
      </div>
    </li>
  );
}

export default FinanceCard;
