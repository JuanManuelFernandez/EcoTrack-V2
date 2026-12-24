import "./ExpensesBarChart.css"

function ExpensesBarChart() {
    return(
        <section className="expenses-bar-chart">
            <header className="expenses-bar-chart-header">
                <div className="expenses-bar-chart-header-text">
                    <h2>Gastos por semana</h2>
                    <span>Mes de 2027</span>
                </div>

                <div className="buttons-container">
                    <button>
                        Semanas
                    </button>

                    <button>
                        Meses
                    </button>
                </div>
            </header>
        </section>
    );
}

export default ExpensesBarChart;