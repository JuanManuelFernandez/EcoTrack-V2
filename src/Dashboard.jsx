import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard">
        <div className="summary-cards">
            <article className="summary-card summary-card-total">
                <span>Total del mes</span>
                <strong>$253.200</strong>
                <span>Diciembre de 2026</span>
            </article>

            <article className="summary-card summary-card-count">
                <span>Gastos registrados</span>
                <strong>12</strong>
                <span>Cada compra cuenta</span>
            </article>

            <article className="summary-card summary-card-top-category">
                <span>Mayor categoria</span>
                <strong>Supermercado</strong>
                <span>55,2% compras</span>
            </article>
        </div>
    </div>
  );
}

export default Dashboard;