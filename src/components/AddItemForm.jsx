import { useState } from 'react';

// Form for adding a new item. Validates input before calling onAdd.
export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [validationError, setValidationError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');

    const trimmedName = name.trim();
    if (!trimmedName) {
      setValidationError('Name is required.');
      return;
    }

    const newItem = { name: trimmedName };
    if (price.trim() !== '') {
      const parsedPrice = Number(price);
      if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
        setValidationError('Price must be a number of 0 or more.');
        return;
      }
      newItem.price = parsedPrice;
    }

    setValidationError('');
    setSubmitting(true);
    try {
      await onAdd(newItem);
      setName('');
      setPrice('');
    } catch (err) {
      setSubmitError(`Could not add the item: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <h2>Add a new item</h2>

      <div className="field">
        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Eraser"
          aria-invalid={validationError ? 'true' : 'false'}
          aria-describedby={validationError ? 'form-message' : undefined}
        />
      </div>

      <div className="field">
        <label htmlFor="item-price">Price (optional)</label>
        <input
          id="item-price"
          type="number"
          min="0"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="0.00"
        />
      </div>

      {(validationError || submitError) && (
        <p id="form-message" className="form-message" role="alert">
          {validationError || submitError}
        </p>
      )}

      <button type="submit" className="primary" disabled={submitting}>
        {submitting ? 'Adding…' : 'Add item'}
      </button>
    </form>
  );
}
