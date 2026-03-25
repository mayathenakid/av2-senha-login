import { useNavigate } from 'react-router-dom';

function Admin() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Área Administrativa</h1>
      <h2>Seja muito bem-vindo, desenvolvedor! 🎉</h2>
      <button onClick={() => navigate('/')}>Sair</button>
    </div>
  );
}

export default Admin;