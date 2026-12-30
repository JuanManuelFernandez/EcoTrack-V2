import { getCategoryLabel } from './expenseCategories.js';
import './ExpenseList.css';

function formatAmount(amountInCents) {
  const digits = String(amountInCents).padStart(3, '0');
  const wholeAmount = Number(digits.slice(0, -2));
  const cents = digits.slice(-2);

  return `$ ${wholeAmount.toLocaleString('es-AR')},${cents}`;
}

function formatDate(date) {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}

function ExpenseList({ expenses = [], isReady = true }) {
  return (
    <section className="expense-list" aria-labelledby="expense-list-title">
      <header className="expense-list-header">
        <div>
          <h2 id="expense-list-title">Gastos cargados</h2>
          <p>Todos los gastos que registraste.</p>
        </div>

        {isReady && (
          <span className="expense-list-count">
            {expenses.length} {expenses.length === 1 ? 'gasto' : 'gastos'}
          </span>
        )}
      </header>

      {!isReady && (
        <p className="expense-list-empty">No pudimos cargar tus gastos.</p>
      )}

      {isReady && expenses.length === 0 && (
        <p className="expense-list-empty">
          Todavía no cargaste gastos. Registrá el primero con «Nuevo gasto».
        </p>
      )}

      {isReady && expenses.length > 0 && (
        <div
          className="expense-list-table-wrapper"
          role="region"
          aria-label="Listado de gastos"
          tabIndex={0}
        >
          <table className="expense-list-table">
            <thead>
              <tr>
                <th scope="col">Descripción</th>
                <th scope="col">Categoría</th>
                <th scope="col">Fecha</th>
                <th scope="col" className="expense-list-amount">Importe</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>
                    <div className="expense-list-description-cell">
                      <span className="expense-list-icon" aria-hidden="true" />
                      <div className="expense-list-text">
                        <span className="expense-list-description">
                          {expense.description}
                        </span>
                        {expense.note && (
                          <span className="expense-list-note">{expense.note}</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className="expense-list-category"
                      data-category={expense.category}
                    >
                      {getCategoryLabel(expense.category)}
                    </span>
                  </td>
                  <td className="expense-list-date">
                    <time dateTime={expense.date}>{formatDate(expense.date)}</time>
                  </td>
                  <td className="expense-list-amount">
                    {formatAmount(expense.amountInCents)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ExpenseList;
