import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import './ExpensesBarChart.css';

function BarChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) {
    return null;
  }

  const amount = Number(payload[0].value).toLocaleString('es-AR');

  return (
    <div className="bar-chart-tooltip">
      <p className="bar-chart-tooltip-label">{label}</p>
      <p className="bar-chart-tooltip-value">Gastos : $ {amount}</p>
    </div>
  );
}

function ExpensesBarChart({ data = [] }) {
  return (
    <section className="expenses-bar-chart">
      <header className="expenses-bar-chart-header">
        <div className="expenses-bar-chart-header-text">
          <h2>Gastos por semana</h2>
          <span>Mes de 2027</span>
        </div>

        <div className="buttons-container">
          <button type="button" id="btnWeek">
            Semanas
          </button>

          <button type="button" id="btnMonth">
            Meses
          </button>
        </div>
      </header>

      <div className="bar-chart-content">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 16, right: 8, left: 0, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />

            <XAxis dataKey="semana" />

            <YAxis
              tickFormatter={(value) =>
                value === 0 ? '0' : `${value / 1000}k`
              }
            />

            <Tooltip cursor={false} content={<BarChartTooltip />} />

            <Bar
              dataKey="total"
              activeBar
              radius={[4, 4, 0, 0]}
              maxBarSize={60}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default ExpensesBarChart;
