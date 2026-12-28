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
            <CartesianGrid vertical={false} stroke="#2A3343" />

            <XAxis
              dataKey="semana"
              stroke="#A1ADC2"
              fontSize={11}
            />

            <YAxis
              stroke="#A1ADC2"
              fontSize={11}
              tickFormatter={(value) => value === 0 ? '0' : `${value / 1000}k`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#111722',
                border: '1px solid #2A3343',
                color: '#F2F5FC',
              }}
              formatter={(value) => [
                `$ ${Number(value).toLocaleString('es-AR')}`,
                'Gastos',
              ]}
            />

            <Bar
              dataKey="total"
              fill="#65E4BD"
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
