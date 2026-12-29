import './ExpenseForm.css';

function ExpenseForm({ onCancel }) {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <section className="expense-form-panel">
      <h2>Nuevo gasto</h2>

      <form className="expense-form" onSubmit={handleSubmit}>
        <div className="expense-form-field expense-form-field-wide">
          <label htmlFor="expense-description">Comercio o descripción</label>
          <input
            id="expense-description"
            name="description"
            autoFocus
            type="text"
            placeholder="Ej. Compra en el supermercado"
            required
          />
        </div>

        <div className="expense-form-field">
          <label htmlFor="expense-amount">Importe</label>
          <input
            id="expense-amount"
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            required
          />
        </div>

        <div className="expense-form-field">
          <label htmlFor="expense-date">Fecha</label>
          <input
            id="expense-date"
            name="date"
            type="date"
            required
          />
        </div>

        <div className="expense-form-field expense-form-field-wide">
          <label htmlFor="expense-category">Categoría</label>
          <select
            id="expense-category"
            name="category"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Elegí una categoría
            </option>
            <option value="supermercado">Supermercado</option>
            <option value="comidas">Comidas y restaurantes</option>
            <option value="transporte">Transporte</option>
            <option value="vivienda">Vivienda</option>
            <option value="servicios">Servicios</option>
            <option value="suscripciones">Suscripciones</option>
            <option value="entretenimiento">Entretenimiento</option>
            <option value="salud">Salud</option>
            <option value="educacion">Educación</option>
            <option value="ropa-compras">Ropa y compras personales</option>
            <option value="otros">Otros</option>
          </select>
        </div>

        <div className="expense-form-field expense-form-field-wide">
          <label htmlFor="expense-note">Nota (opcional)</label>
          <textarea
            id="expense-note"
            name="note"
            rows={3}
            placeholder="Información adicional sobre el gasto"
          />
        </div>

        <div className="expense-form-actions">
          <button
            type="button"
            className="expense-form-cancel"
            onClick={onCancel}
          >
            Cancelar
          </button>

          <button type="submit" className="expense-form-save">
            Guardar gasto
          </button>
        </div>
      </form>
    </section>
  );
}

export default ExpenseForm;
