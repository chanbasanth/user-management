import { useEffect, useState } from 'react';
import { getUsers, createUser, updateUser, deleteUser } from '../services/api';
import Spinner from '../components/Spinner';
import ErrorBanner from '../components/ErrorBanner';
import UserForm from '../components/UserForm';
import UserTable from '../components/UserTable';

/**
 * Home page:
 * - fetch users on mount
 * - show list (table)
 * - show create drawer
 * - show edit drawer with prefilled form
 * - delete user (confirm), and update local state (JSONPlaceholder doesn't persist)
 */
export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  const [showCreate, setShowCreate] = useState(false);
  const [editing, setEditing] = useState(null);
  const [actionBusy, setActionBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const data = await getUsers();
        if (!cancelled) setUsers(data);
      } catch (e) {
        if (!cancelled) setErr(e.message || 'Failed to load users.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const handleCreate = async (payload) => {
    setActionBusy(true);
    try {
      const created = await createUser(payload);
      // JSONPlaceholder returns id=101 etc. We append to local list to simulate persistence.
      const newUser = { id: created.id || Date.now(), ...payload };
      setUsers(prev => [newUser, ...prev]);
      setShowCreate(false);
    } catch (e) {
      alert(e.message || 'Create failed.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleEditSubmit = async (patch) => {
    if (!editing) return;
    setActionBusy(true);
    try {
      await updateUser(editing.id, patch);
      setUsers(prev => prev.map(u => u.id === editing.id ? { ...u, ...patch } : u));
      setEditing(null);
    } catch (e) {
      alert(e.message || 'Update failed.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleDelete = async (u) => {
    if (!window.confirm(`Delete ${u.name}?`)) return;
    setActionBusy(true);
    try {
      await deleteUser(u.id);
      setUsers(prev => prev.filter(x => x.id !== u.id));
    } catch (e) {
      alert(e.message || 'Delete failed.');
    } finally {
      setActionBusy(false);
    }
  };

  return (
    <section className="grid" style={{gap:16}}>
      <div className="toolbar">
        <h1 style={{margin:0}}>Users ({users.length})</h1>
        <div className="stack-sm">
          <button className="btn" onClick={() => { setShowCreate(s => !s); setEditing(null); }}>
            {showCreate ? 'Close' : 'New User'}
          </button>
        </div>
      </div>

      {err && <ErrorBanner message={err} />}

      {showCreate && (
        <div className="drawer card">
          <h3>Create User</h3>
          <UserForm mode="create" onCancel={() => setShowCreate(false)} onSubmit={handleCreate} />
        </div>
      )}

      {editing && (
        <div className="drawer card">
          <h3>Edit: {editing.name}</h3>
          <UserForm mode="edit" initial={editing} onCancel={() => setEditing(null)} onSubmit={handleEditSubmit} />
        </div>
      )}

      {loading ? (
        <div className="card" style={{display:'flex', justifyContent:'center'}}>
          <Spinner label="Loading users..." />
        </div>
      ) : (
        <div className="card">
          <UserTable users={users} onEdit={setEditing} onDelete={handleDelete} />
        </div>
      )}

      {actionBusy && (
        <div aria-live="polite" style={{opacity:.9}}>
          <Spinner label="Processing..." />
        </div>
      )}
    </section>
  );
}
