import { PieChart, Pie, Sector, ResponsiveContainer, Tooltip } from 'recharts';
import './ExpensesPieChart.css';

function formatAmount(amount) {
  return `$ ${Number(amount).toLocaleString('es-AR')}`;
}

function formatPercentage(amount, total) {
  const percentage = total > 0 ? amount / total : 0;

  return percentage.toLocaleString('es-AR', {
    style: 'percent',
    maximumFractionDigits: 1,
  });
}

function CategorySector({ payload, ...sectorProps }) {
  return (
    <Sector
      {...sectorProps}
      className="pie-chart-sector"
      data-category={payload?.id}
    />
  );
}

function PieChartTooltip({ active, payload }) {
  if (!active || !payload?.length) {
    return null;
  }

  const category = payload[0];

  return (
    <div className="pie-chart-tooltip" data-category={category.payload.id}>
      <p className="pie-chart-tooltip-value">
        {category.name} : {formatAmount(category.value)}
      </p>
    </div>
  );
}

function ExpensesPieChart({ data = [] }) {
  const total = data.reduce((sum, category) => sum + category.total, 0);

  return (
    <section className="expenses-pie-chart">
      <header className="expenses-pie-chart-header">
        <div>
          <h2>¿En qué se va?</h2>
          <span>Distribución por categoría</span>
        </div>

        <select
          className="pie-chart-period"
          aria-label="Período del gráfico de categorías"
          defaultValue="month"
        >
          <option value="month">Todo el mes</option>
        </select>
      </header>

      {total > 0 ? (
        <div className="pie-chart-content">
          <div className="pie-chart-canvas">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="total"
                  nameKey="categoria"
                  cx="50%"
                  cy="50%"
                  outerRadius="85%"
                  startAngle={90}
                  endAngle={-270}
                  shape={CategorySector}
                />

                <Tooltip content={<PieChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="pie-chart-legend">
            {data.map((category) => (
              <li key={category.id} data-category={category.id}>
                <span className="pie-chart-swatch" aria-hidden="true" />
                <span className="pie-chart-category">
                  {category.categoria}
                </span>
                <strong className="pie-chart-percentage">
                  {formatPercentage(category.total, total)}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="pie-chart-empty">No hay gastos en este período.</p>
      )}

      <footer className="pie-chart-total">
        <span>Total del período</span>
        <strong>{formatAmount(total)}</strong>
      </footer>
    </section>
  );
}

export default ExpensesPieChart;
