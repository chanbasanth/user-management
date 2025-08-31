import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUser } from '../services/api';
import Spinner from '../components/Spinner';
import ErrorBanner from '../components/ErrorBanner';

/**
 * Fetch and show single user detail
 */
export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const data = await getUser(id);
        if (!cancelled) setUser(data);
      } catch (e) {
        if (!cancelled) setErr(e.message || 'Failed to load user.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <div className="card">
        <Spinner label="Loading user..." />
      </div>
    );
  }

  if (err) return <ErrorBanner message={err} />;
  if (!user) return <div className="banner info">User not found.</div>;

  return (
    <div className="card">
      <div className="stack-sm" style={{marginBottom:12}}>
        <h2 style={{margin:0}}>{user.name}</h2>
        <Link to="/" className="btn secondary">Back</Link>
      </div>

      <div className="grid cols-2">
        <div>
          <p><strong>Id: </strong>{user.id}</p>
        </div>
        <div>
          <p><strong>Email:</strong><br /> {user.email}</p>
        </div>
        <div>
          <p><strong>Phone:</strong><br /> {user.phone}</p>
        </div>
        <div>
          <p><strong>Username:</strong><br /> {user.username || '—'}</p>
        </div>
        <div>
          <p><strong>Website:</strong><br /> {user.website || '—'}</p>
        </div>
      </div>
    </div>
  );
}
