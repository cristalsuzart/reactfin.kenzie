import { useState } from "react";
import Header from "./components/Header/Header";
import FinanceForm from "./components/FinanceForm/FinanceForm";
import FinanceList from "./components/FinanceList/FinanceList";
import Total from "./components/Total/Total";
import "./App.scss";

function App() {
  const [transactions, setTransactions] = useState([]);

  const handleAddTransaction = (transaction) => {
    setTransactions((prev) => [
      ...prev,
      { ...transaction, id: crypto.randomUUID() },
    ]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    );
  };

  const total = transactions.reduce((acc, transaction) => {
    return transaction.type === "Entrada"
      ? acc + transaction.value
      : acc - transaction.value;
  }, 0);

  return (
    <div className="app">
      <Header />
      <main className="app__content">
        <div className="app__column">
          <FinanceForm onAddTransaction={handleAddTransaction} />
          <Total total={total} />
        </div>
        <FinanceList
          transactions={transactions}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </main>
    </div>
  );
}

export default App;
