import { useEffect, useState } from 'react';

export default function UserForm({ mode, initial = {}, onCancel, onSubmit }) {
  const [name, setName] = useState(initial.name || '');
  const [email, setEmail] = useState(initial.email || '');
  const [phone, setPhone] = useState(initial.phone || '');
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (mode === "edit") {
      setName(initial.name || '');
      setEmail(initial.email || '');
      setPhone(initial.phone || '');
    }
  }, [mode, initial]); // only reset when switching mode/user

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErr('Please fill name, email and phone.');
      return;
    }

    const payload = { name, email, phone };

    try {
      setSubmitting(true);
      await onSubmit(payload);
    } catch (error) {
      setErr(error?.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="grid" onSubmit={handleSubmit} aria-busy={submitting}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label>Name</label>
          <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Jane Cooper" />
        </div>
        <div>
          <label>Email</label>
          <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="jane@example.com" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label>Phone</label>
          <input className="input" value={phone} onChange={e => setPhone(e.target.value)} placeholder="(555) 123-4567" />
        </div>
      </div>

      {err && <div className="banner error">{err}</div>}

      <div className="stack-sm">
        <button className="btn" type="submit" disabled={submitting}>
          {mode === 'create' ? 'Create User' : 'Save Changes'}
        </button>
        <button className="btn secondary" type="button" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
      </div>
    </form>
  );
}
