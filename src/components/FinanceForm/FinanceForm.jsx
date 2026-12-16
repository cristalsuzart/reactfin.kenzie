import { useState } from "react";
import "./FinanceForm.scss";

function FinanceForm({ onAddTransaction }) {
  const [description, setDescription] = useState("");
  const [value, setValue] = useState("");
  const [type, setType] = useState("Entrada");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!description || !value) return;

    onAddTransaction({
      description,
      value: Number(value),
      type,
    });

    setDescription("");
    setValue("");
    setType("Entrada");
  };

  return (
    <form className="finance-form" onSubmit={handleSubmit}>
      <label className="finance-form__label" htmlFor="description">
        Descrição
      </label>
      <input
        className="finance-form__input"
        id="description"
        type="text"
        placeholder="Digite aqui sua descrição"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <span className="finance-form__helper">Ex: Compra de roupas</span>

      <label className="finance-form__label" htmlFor="value">
        Valor (R$)
      </label>
      <input
        className="finance-form__input"
        id="value"
        type="number"
        placeholder="1"
        min="0"
        step="0.01"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />

      <label className="finance-form__label" htmlFor="type">
        Tipo de valor
      </label>
      <select
        className="finance-form__select"
        id="type"
        value={type}
        onChange={(event) => setType(event.target.value)}
      >
        <option value="Entrada">Entrada</option>
        <option value="Despesa">Despesa</option>
      </select>

      <button className="finance-form__button" type="submit">
        Inserir valor
      </button>
    </form>
  );
}

export default FinanceForm;
