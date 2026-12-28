import './App.css'
import Sidebar from './Sidebar.jsx'
import Dashboard from './Dashboard.jsx'
import ExpensesBarChart from './ExpensesBarChart.jsx'
import { gastosPorSemana } from './mockDashboard.js'
import plusIcon from './assets/plus.svg'

function App() {
  
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <header className="main-header">
          <div>
            <span className="sup-title">CLARIDAD SOBRE TUS GASTOS</span>
            <h1 className="main-title">Tus gastos</h1>
            <span className="sub-title">Tus gastos en un solo lugar.</span>

          </div>
          <button className="new-expense-button"><img src={plusIcon} alt="Plus" />Nuevo gasto</button>
        </header>

        <Dashboard />

        <ExpensesBarChart data={gastosPorSemana} />
      </main>
    </div>
  )
}

export default App
