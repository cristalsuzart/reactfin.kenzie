import "./Total.scss";

function Total({ total }) {
  return (
    <div className="total">
      <div className="total__row">
        <span className="total__label">Valor total:</span>
        <strong className="total__value">
          R$ {total.toFixed(2).replace(".", ",")}
        </strong>
      </div>
      <span className="total__helper">O valor se refere ao saldo</span>
    </div>
  );
}

export default Total;
