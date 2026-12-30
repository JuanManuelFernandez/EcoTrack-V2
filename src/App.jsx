import { useRef, useState } from 'react'
import './App.css'
import Sidebar from './Sidebar.jsx'
import Dashboard from './Dashboard.jsx'
import ExpenseForm from './ExpenseForm.jsx'
import ExpenseList from './ExpenseList.jsx'
import ExpensesBarChart from './ExpensesBarChart.jsx'
import ExpensesPieChart from './ExpensesPieChart.jsx'
import { gastosPorSemana, gastosPorCategoria } from './mockDashboard.js'
import { loadExpenses, saveExpenses } from './expenseStorage.js'
import plusIcon from './assets/plus.svg'

function loadInitialExpenseState() {
  try {
    return {
      expenses: loadExpenses(),
      storageReady: true,
      storageError: '',
      storageMessage: '',
    }
  } catch {
    return {
      expenses: [],
      storageReady: false,
      storageError: 'No pudimos recuperar los gastos guardados.',
      storageMessage: '',
    }
  }
}

function App() {
  const [isExpenseFormOpen, setIsExpenseFormOpen] = useState(false)
  const [expenseState, setExpenseState] = useState(loadInitialExpenseState)
  const { expenses, storageReady, storageError, storageMessage } = expenseState
  const newExpenseButtonRef = useRef(null)

  function openExpenseForm() {
    setExpenseState((currentState) => ({
      ...currentState,
      storageError: currentState.storageReady ? '' : currentState.storageError,
      storageMessage: '',
    }))
    setIsExpenseFormOpen(true)
  }

  function closeExpenseForm() {
    setIsExpenseFormOpen(false)
    newExpenseButtonRef.current?.focus()
  }

  function handleSaveExpense(expense) {
    if (!storageReady) {
      return false
    }

    const updatedExpenses = [expense, ...expenses]

    try {
      saveExpenses(updatedExpenses)
      setExpenseState({
        expenses: updatedExpenses,
        storageReady: true,
        storageError: '',
        storageMessage: 'Gasto guardado.',
      })
      closeExpenseForm()
      return true
    } catch {
      setExpenseState((currentState) => ({
        ...currentState,
        storageError: 'No pudimos guardar el gasto. Intentá nuevamente.',
        storageMessage: '',
      }))
      return false
    }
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

        {storageError && (
          <p className="expense-storage-error" role="alert">
            {storageError}
          </p>
        )}

        {storageMessage && (
          <p className="expense-storage-success" role="status">
            {storageMessage}
          </p>
        )}

        {isExpenseFormOpen && (
          <ExpenseForm
            onCancel={closeExpenseForm}
            onSave={handleSaveExpense}
          />
        )}

        <Dashboard />

        <div className="dashboard-charts">
          <ExpensesBarChart data={gastosPorSemana} />
          <ExpensesPieChart data={gastosPorCategoria} />
        </div>

        <ExpenseList expenses={expenses} isReady={storageReady} />
      </main>
    </div>
  )
}

export default App
