import { useEffect, useRef, useState } from 'react';
import '../css/modal.css';

function startWaarden(fields, initial) {
  const waarden = {};
  for (const f of fields) {
    let w = initial[f.name] ?? '';
    // een datum uit de API ("2024-05-01T00:00:00") moet "2024-05-01" worden voor <input type="date">
    if (f.type === 'date' && typeof w === 'string') w = w.slice(0, 10);
    waarden[f.name] = w;
  }
  return waarden;
}


//bevat drie modes
export default function FormModal({ mode, title, fields = [], initial = {}, onSubmit, onClose }) {
  const dialogRef = useRef(null);
  const [values, setValues] = useState(() => startWaarden(fields, initial));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  function sluit() {
    dialogRef.current?.close(); 
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await onSubmit(values);
      sluit();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const isDelete = mode === 'delete';
  const knopTekst = { create: 'Toevoegen', edit: 'Opslaan', delete: 'Verwijderen' }[mode];

  return (
    <dialog
      ref={dialogRef}
      className="form-modal"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && sluit()}
    >
      <form onSubmit={handleSubmit}>
        <h3>{title}</h3>

        {isDelete ? (
          <p>
            Weet je zeker dat je <strong>{initial.title}</strong> wilt verwijderen? Dit kan niet
            ongedaan worden gemaakt.
          </p>
        ) : (
          fields.map((f) => (
            <div className="form-modal-veld" key={f.name}>
              <label htmlFor={`veld-${f.name}`}>{f.label}</label>
              {f.type === 'textarea' ? (
                <textarea
                  id={`veld-${f.name}`}
                  rows="4"
                  value={values[f.name]}
                  required={f.required}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                />
              ) : (
                <input
                  id={`veld-${f.name}`}
                  type={f.type || 'text'}
                  value={values[f.name]}
                  required={f.required}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                />
              )}
            </div>
          ))
        )}

        {error && <p className="form-modal-error" role="alert">{error}</p>}

        <div className="form-modal-knoppen">
          <button type="button" onClick={sluit} disabled={busy}>
            Annuleren
          </button>
          <button type="submit" className={isDelete ? 'gevaar' : 'primair'} disabled={busy}>
            {busy ? 'Bezig...' : knopTekst}
          </button>
        </div>
      </form>
    </dialog>
  );
}