import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

function App() {
  const [alunos, setAlunos] = useState([]);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [curso, setCurso] = useState('');
  const [telefone, setTelefone] = useState('');
  const [buscaCurso, setBuscaCurso] = useState('');

  async function listarAlunos() {
  let query = supabase
    .from('alunos')
    .select('*')
    .order('nome', { ascending: true });

  if (buscaCurso.trim() !== '') {
    query = query.eq('curso', buscaCurso);
  }

  const { data, error } = await query;

  if (error) {
    console.error(error.message);
    return;
  }

  setAlunos(data);
}

  async function cadastrarAluno(event) {
    event.preventDefault();

  if (nome.trim() === '') {
    alert('O nome não pode estar vazio');
    return;
  }

    const { error } = await supabase
      .from('alunos')
      .insert([
        {
          nome,
          email,
          curso,
          telefone
        }
      ]);

    if (error) {
      console.error(error.message);
      return;
    }

    setNome('');
    setEmail('');
    setCurso('');
    setTelefone('');

    listarAlunos();
  }

  async function excluirAluno(id) {
    const { error } = await supabase
      .from('alunos')
      .delete()
      .eq('id', id);

    if (error) {
      console.error(error.message);
      return;
    }

    listarAlunos();
  }

  useEffect(() => {
    listarAlunos();
  }, []);

  async function atualizarCurso(id, novoCurso) {
  const { error } = await supabase
    .from('alunos')
    .update({
      curso: novoCurso
    })
    .eq('id', id);

  if (error) {
    console.error(error.message);
    return;
  }

  listarAlunos();
  }

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h1>Cadastro de Alunos</h1>

      <form onSubmit={cadastrarAluno}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Curso"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
        />

        <input
          type="telephone"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />

        <button type="submit">Cadastrar</button>
      </form>
        <input
  type="text"
  placeholder="Buscar por curso"
  value={buscaCurso}
  onChange={(e) => setBuscaCurso(e.target.value)}
/>

<button onClick={listarAlunos}>
  Buscar
</button>

      <hr />

      <h2>Alunos cadastrados</h2>

      <ul>
        {alunos.map((aluno) => (
          <li key={aluno.id}>
            {aluno.nome} - {aluno.email} - {aluno.curso} - {aluno.telefone}

            <button onClick={() => excluirAluno(aluno.id)}>
              Excluir
            </button>
            <button onClick={() => atualizarCurso(aluno.id, 'Medicina')}>
              Trocar curso para medicina
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;