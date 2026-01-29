import { Link } from 'react-router-dom';

function Users() {
  const users = [
    { id: 1, name: 'Alice Johnson', role: 'Developer' },
    { id: 2, name: 'Bob Smith', role: 'Designer' },
    { id: 3, name: 'Charlie Brown', role: 'Manager' },
    { id: 4, name: 'Diana Prince', role: 'Product Owner' },
  ];

  return (
    <div className="page">
      <h1>👥 Users Page</h1>
      <p>Click on a user to see their profile (demonstrates dynamic routing)</p>
      
      <div className="users-grid">
        {users.map((user) => (
          <Link to={`/users/${user.id}`} key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p>{user.role}</p>
          </Link>
        ))}
      </div>

      <div className="info-box">
        <h3>💡 Tip:</h3>
        <p>Notice how the URL changes when you click on a user. Each user has a unique URL with their ID as a parameter.</p>
      </div>
    </div>
  );
}

export default Users;