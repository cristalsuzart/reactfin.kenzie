import FinanceCard from "../FinanceCard/FinanceCard";
import "./FinanceList.scss";

function FinanceList({ transactions, onDeleteTransaction }) {
  return (
    <section className="finance-list">
      <h2 className="finance-list__title">Resumo financeiro</h2>
      <ul className="finance-list__items">
        {transactions.length === 0 ? (
          <p className="finance-list__empty">
            Você ainda não possui nenhum lançamento.
          </p>
        ) : (
          transactions.map((transaction) => (
            <FinanceCard
              key={transaction.id}
              transaction={transaction}
              onDelete={onDeleteTransaction}
            />
          ))
        )}
      </ul>
    </section>
  );
}

export default FinanceList;
