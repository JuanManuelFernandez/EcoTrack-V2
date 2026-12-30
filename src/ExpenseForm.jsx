import { useState } from 'react';
import { expenseCategories } from './expenseCategories.js';
import './ExpenseForm.css';

function parseAmountInCents(value) {
  if (!/^\d+(?:\.\d{1,2})?$/.test(value)) {
    return null;
  }

  const [wholeAmount, decimalAmount = ''] = value.split('.');
  const amountInCents = Number(wholeAmount) * 100
    + Number(decimalAmount.padEnd(2, '0'));

  return Number.isSafeInteger(amountInCents) && amountInCents > 0
    ? amountInCents
    : null;
}

function ExpenseForm({ onCancel, onSave }) {
  const [formError, setFormError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const description = String(formData.get('description') ?? '').trim();
    const amountInCents = parseAmountInCents(
      String(formData.get('amount') ?? ''),
    );

    if (!description) {
      setFormError('Ingresá un comercio o una descripción.');
      form.elements.namedItem('description').focus();
      return;
    }

    if (amountInCents === null) {
      setFormError('Ingresá un importe válido, mayor que cero y con hasta dos decimales.');
      form.elements.namedItem('amount').focus();
      return;
    }

    const expense = {
      id: crypto.randomUUID(),
      description,
      amountInCents,
      date: String(formData.get('date')),
      category: String(formData.get('category')),
      note: String(formData.get('note') ?? '').trim(),
      origin: 'manual',
      createdAt: new Date().toISOString(),
    };

    onSave(expense);
  }

  return (
    <section className="expense-form-panel">
      <h2>Nuevo gasto</h2>

      <form
        className="expense-form"
        onSubmit={handleSubmit}
        onChange={() => setFormError('')}
      >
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
            {expenseCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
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

        {formError && (
          <p className="expense-form-error" role="alert">
            {formError}
          </p>
        )}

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
