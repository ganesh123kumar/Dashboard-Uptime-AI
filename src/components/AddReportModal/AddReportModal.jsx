import { useState } from 'react';
import './AddReportModal.css';

function AddReportModal({ onClose, onSubmit }) {
  const [form, setForm]     = useState({ title: '', subtitle: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.title.trim())    e.title    = 'Title is required';
    if (!form.subtitle.trim()) e.subtitle = 'Subtitle is required';
    return e;
  };

  const handleChange = ({ target: { name, value } }) => {
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({ title: form.title.trim(), subtitle: form.subtitle.trim() });
  };

  return (
    <div className="backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal__header">
          <h2 className="modal__title" id="modal-title">Add Dashboard Report</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form className="modal__form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label className="field__label" htmlFor="title">Title <span className="req">*</span></label>
            <input
              id="title" name="title" type="text"
              className={`field__input ${errors.title ? 'field__input--err' : ''}`}
              placeholder="e.g. Weekly Alert Summary"
              value={form.title} onChange={handleChange} autoFocus
            />
            {errors.title && <span className="field__err">{errors.title}</span>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="subtitle">Subtitle <span className="req">*</span></label>
            <input
              id="subtitle" name="subtitle" type="text"
              className={`field__input ${errors.subtitle ? 'field__input--err' : ''}`}
              placeholder="e.g. Last 7 Days"
              value={form.subtitle} onChange={handleChange}
            />
            {errors.subtitle && <span className="field__err">{errors.subtitle}</span>}
          </div>

          <div className="modal__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn--primary">Create</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddReportModal;
