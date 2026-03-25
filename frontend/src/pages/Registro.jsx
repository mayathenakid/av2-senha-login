import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Registro() {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register', { login, senha });
      setMensagem('Cadastro realizado com sucesso!');
      setTimeout(() => navigate('/'), 2000);
    } catch (error) {
      setMensagem(error.response?.data?.erro || 'Erro ao registrar');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Registro de Desenvolvedor</h2>
      <form onSubmit={handleRegister}>
        <div>
          <label>Login:</label>
          <input type="text" value={login} onChange={(e) => setLogin(e.target.value)} required />
        </div>
        <div>
          <label>Senha:</label>
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </div>
        <button type="submit">Cadastrar</button>
      </form>
      {mensagem && <p>{mensagem}</p>}
      <button onClick={() => navigate('/')}>Já tenho conta (Fazer Login)</button>
    </div>
  );
}

export default Registro;