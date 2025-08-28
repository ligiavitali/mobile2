import { saveData, getData } from './storageService';

const ALUNOS_KEY = 'alunos';

export const getAlunos = async () => {
  const alunos = await getData(ALUNOS_KEY);
  return alunos || [];
};

export const saveAluno = async (aluno) => {
  const alunos = await getAlunos();
  const newAluno = {
    id: Date.now().toString(),
    ...aluno,
  };
  alunos.push(newAluno);
  await saveData(ALUNOS_KEY, alunos);
  return newAluno;
};

export const updateAluno = async (id, updatedAluno) => {
  const alunos = await getAlunos();
  const index = alunos.findIndex(aluno => aluno.id === id);
  if (index !== -1) {
    alunos[index] = { ...alunos[index], ...updatedAluno };
    await saveData(ALUNOS_KEY, alunos);
    return alunos[index];
  }
  return null;
};

export const deleteAluno = async (id) => {
  const alunos = await getAlunos();
  const filteredAlunos = alunos.filter(aluno => aluno.id !== id);
  await saveData(ALUNOS_KEY, filteredAlunos);
  return true;
};

