import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard">

        <div className="dashboard-filters">
            <div className="filter-group">
                <label htmlFor="expense-month">Mes</label>
                <select id="expense-month" defaultValue="01">
                <option value="01">Enero</option>
                <option value="02">Febrero</option>
                <option value="03">Marzo</option>
                <option value="04">Abril</option>
                <option value="05">Mayo</option>
                <option value="06">Junio</option>
                <option value="07">Julio</option>
                <option value="08">Agosto</option>
                <option value="09">Septiembre</option>
                <option value="10">Octubre</option>
                <option value="11">Noviembre</option>
                <option value="12">Diciembre</option>
                </select>
            </div>

            <div className="filter-group">
                <label htmlFor="expense-year">Año</label>
                <select id="expense-year" defaultValue="2027">
                <option value="2027">2027</option>
                </select>
            </div>
        </div>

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