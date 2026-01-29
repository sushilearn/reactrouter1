import { useParams, useNavigate, Link } from 'react-router-dom';

function UserProfile() {
  const { userId } = useParams();
  const navigate = useNavigate();

  // Mock user data
  const users = {
    1: { name: 'Alice Johnson', role: 'Developer', email: 'alice@example.com', bio: 'Full-stack developer with 5 years of experience' },
    2: { name: 'Bob Smith', role: 'Designer', email: 'bob@example.com', bio: 'UI/UX designer passionate about user experience' },
    3: { name: 'Charlie Brown', role: 'Manager', email: 'charlie@example.com', bio: 'Project manager ensuring smooth team operations' },
    4: { name: 'Diana Prince', role: 'Product Owner', email: 'diana@example.com', bio: 'Product strategist with a focus on customer needs' },
  };

  const user = users[userId];

  if (!user) {
    return (
      <div className="page">
        <h1>❌ User Not Found</h1>
        <p>The user with ID {userId} does not exist.</p>
        <Link to="/users" className="button">← Back to Users</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <button onClick={() => navigate('/users')} className="back-button">
        ← Back to Users
      </button>
      
      <h1>👤 User Profile</h1>
      
      <div className="profile-card">
        <h2>{user.name}</h2>
        <p className="role">{user.role}</p>
        <p className="email">📧 {user.email}</p>
        <p className="bio">{user.bio}</p>
      </div>

      <div className="info-box">
        <h3>🔍 Route Parameter:</h3>
        <p>The user ID <code>{userId}</code> was extracted from the URL using <code>useParams()</code></p>
        <p>Current URL: <code>/users/{userId}</code></p>
      </div>
    </div>
  );
}

export default UserProfile;