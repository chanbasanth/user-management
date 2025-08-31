import { Link } from 'react-router-dom';

/**
 * users: array of user objects { id, name, email, phone }
 * onEdit(user) -> called when Edit clicked
 * onDelete(user) -> called when Delete clicked
 */
export default function UserTable({ users = [], onEdit, onDelete }) {
  if (!users.length) {
    return <div className="banner info">No users found.</div>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th style={{width: '30%'}}>Name</th>
            <th style={{width: '30%'}}>Email</th>
            <th style={{width: '20%'}}>Phone</th>
            <th style={{width: '20%'}}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td><Link to={`/users/${u.id}`}>{u.name}</Link></td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td>
                <div style={{display:'flex', gap:10, flexWrap:'wrap'}}>
                  <button className="btn secondary" onClick={() => onEdit(u)}>Edit</button>
                  <button className="btn danger" onClick={() => onDelete(u)}>Delete</button>
                  <Link to={`/users/${u.id}`} className="btn link">View</Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
