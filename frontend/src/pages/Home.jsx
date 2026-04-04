import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div>
      <div style={{ background: 'black', color: 'white', padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
        <h1>Ethiopia Tourism 🇪🇹</h1>
        <div>
          <span style={{ marginRight: '1rem' }}>Welcome, {user?.fullname || user?.username}</span>
          <button onClick={handleLogout} style={{ background: 'red', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>
      <div style={{ textAlign: 'center', margin: '2rem' }}>
        <h2>Discover Ethiopia</h2>
        <p>Land of Origins</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', padding: '2rem' }}>
        {['Lalibela', 'Simien Mountains', 'Danakil Depression', 'Axum'].map(place => (
          <div key={place} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
            <h3>{place}</h3>
            <p>Amazing destination</p>
          </div>
        ))}
      </div>
    </div>
  );
}