import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login() {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await api.post('/login', { login, senha });
      navigate('/admin');
    } catch (error) {
      setMensagem(error.response?.data?.erro || 'Erro ao fazer login');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Login de Acesso</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Login:</label>
          <input type="text" value={login} onChange={(e) => setLogin(e.target.value)} required />
        </div>
        <div>
          <label>Senha:</label>
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </div>
        <button type="submit">Entrar</button>
      </form>
      {mensagem && <p style={{ color: 'red' }}>{mensagem}</p>}
      <button onClick={() => navigate('/registro')}>Criar uma conta</button>
    </div>
  );
}

export default Login;