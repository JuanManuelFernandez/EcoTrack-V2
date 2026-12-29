import { useRef, useState } from 'react'
import './App.css'
import Sidebar from './Sidebar.jsx'
import Dashboard from './Dashboard.jsx'
import ExpenseForm from './ExpenseForm.jsx'
import ExpensesBarChart from './ExpensesBarChart.jsx'
import ExpensesPieChart from './ExpensesPieChart.jsx'
import { gastosPorSemana, gastosPorCategoria } from './mockDashboard.js'
import plusIcon from './assets/plus.svg'

function App() {
  const [isExpenseFormOpen, setIsExpenseFormOpen] = useState(false)
  const newExpenseButtonRef = useRef(null)

  function openExpenseForm() {
    setIsExpenseFormOpen(true)
  }

  function closeExpenseForm() {
    setIsExpenseFormOpen(false)
    newExpenseButtonRef.current?.focus()
  }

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
          <button
            ref={newExpenseButtonRef}
            type="button"
            className="new-expense-button"
            onClick={openExpenseForm}
            aria-expanded={isExpenseFormOpen}
          >
            <img src={plusIcon} alt="Plus" />
            Nuevo gasto
          </button>
        </header>

        {isExpenseFormOpen && (
          <ExpenseForm onCancel={closeExpenseForm} />
        )}

        <Dashboard />

        <div className="dashboard-charts">
          <ExpensesBarChart data={gastosPorSemana} />
          <ExpensesPieChart data={gastosPorCategoria} />
        </div>
      </main>
    </div>
  )
}

export default App
