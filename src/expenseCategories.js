export const expenseCategories = [
  { id: 'supermercado', label: 'Supermercado' },
  { id: 'comidas', label: 'Comidas y restaurantes' },
  { id: 'transporte', label: 'Transporte' },
  { id: 'vivienda', label: 'Vivienda' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'suscripciones', label: 'Suscripciones' },
  { id: 'entretenimiento', label: 'Entretenimiento' },
  { id: 'salud', label: 'Salud' },
  { id: 'educacion', label: 'Educación' },
  { id: 'ropa-compras', label: 'Ropa y compras personales' },
  { id: 'otros', label: 'Otros' },
];

export function getCategoryLabel(categoryId) {
  const category = expenseCategories.find((item) => item.id === categoryId);
  return category?.label ?? 'Categoría no disponible';
}
