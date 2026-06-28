import { useState, useEffect } from 'react';

const EMPTY = { title: '', description: '', priority: 'medium', dueDate: '' };

function validate(fields) {
  const errs = {};
  if (!fields.title.trim()) errs.title = 'title is required';
  else if (fields.title.trim().length > 100) errs.title = 'title must be 100 characters or fewer';
  if (fields.description.length > 500) errs.description = 'description must be 500 characters or fewer';
  return errs;
}

function TaskForm({ onSubmit, editTask, onCancelEdit }) {
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (editTask) {
      setFields({
        title: editTask.title || '',
        description: editTask.description || '',
        priority: editTask.priority || 'medium',
        dueDate: editTask.dueDate ? editTask.dueDate.split('T')[0] : '',
      });
      setErrors({});
      setOpen(true);
    }
  }, [editTask]);

  const set = (key, value) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async () => {
    const errs = validate(fields);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      await onSubmit({
        title: fields.title.trim(),
        description: fields.description.trim(),
        priority: fields.priority,
        dueDate: fields.dueDate || null,
      });
      setFields(EMPTY);
      setErrors({});
      setOpen(false);
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFields(EMPTY);
    setErrors({});
    setOpen(false);
    if (onCancelEdit) onCancelEdit();
  };

  const isEditing = Boolean(editTask);

  if (!open && !isEditing) {
    return (
      <button className="add-btn" onClick={() => setOpen(true)}>
        + add task
      </button>
    );
  }

  return (
    <div className="form">
      <h3>{isEditing ? 'Edit task' : 'New task'}</h3>

      {errors.form && <p className="form-error">{errors.form}</p>}

      <div className="field">
        <label>title <span className="required">*</span></label>
        <input
          className={errors.title ? 'error' : ''}
          placeholder="what needs to be done?"
          value={fields.title}
          onChange={(e) => set('title', e.target.value)}
          maxLength={101}
          autoFocus
        />
        <div className="field-meta">
          {errors.title && <span className="error-msg">{errors.title}</span>}
          <span className={`count ${fields.title.length > 90 ? 'warn' : ''}`}>
            {fields.title.length}/100
          </span>
        </div>
      </div>

      <div className="field">
        <label>description</label>
        <textarea
          className={errors.description ? 'error' : ''}
          placeholder="add more details (optional)"
          value={fields.description}
          onChange={(e) => set('description', e.target.value)}
          rows={3}
          maxLength={501}
        />
        <div className="field-meta">
          {errors.description && <span className="error-msg">{errors.description}</span>}
          <span className={`count ${fields.description.length > 450 ? 'warn' : ''}`}>
            {fields.description.length}/500
          </span>
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label>priority</label>
          <select value={fields.priority} onChange={(e) => set('priority', e.target.value)}>
            <option value="high">high</option>
            <option value="medium">medium</option>
            <option value="low">low</option>
          </select>
        </div>

        <div className="field">
          <label>due date</label>
          <input
            type="date"
            value={fields.dueDate}
            onChange={(e) => set('dueDate', e.target.value)}
          />
        </div>
      </div>

      <div className="form-actions">
        <button className="cancel-btn" onClick={handleCancel} disabled={submitting}>
          cancel
        </button>
        <button className="submit-btn" onClick={handleSubmit} disabled={submitting}>
          {submitting ? 'saving...' : isEditing ? 'save changes' : 'add task'}
        </button>
      </div>
    </div>
  );
}

export default TaskForm;
