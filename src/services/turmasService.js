import { saveData, getData } from './storageService';

const TURMAS_KEY = 'turmas';

export const getTurmas = async () => {
  const turmas = await getData(TURMAS_KEY);
  return turmas || [];
};

export const saveTurma = async (turma) => {
  const turmas = await getTurmas();
  const newTurma = {
    id: Date.now().toString(),
    ...turma,
  };
  turmas.push(newTurma);
  await saveData(TURMAS_KEY, turmas);
  return newTurma;
};

export const updateTurma = async (id, updatedTurma) => {
  const turmas = await getTurmas();
  const index = turmas.findIndex(turma => turma.id === id);
  if (index !== -1) {
    turmas[index] = { ...turmas[index], ...updatedTurma };
    await saveData(TURMAS_KEY, turmas);
    return turmas[index];
  }
  return null;
};

export const deleteTurma = async (id) => {
  const turmas = await getTurmas();
  const filteredTurmas = turmas.filter(turma => turma.id !== id);
  await saveData(TURMAS_KEY, filteredTurmas);
  return true;
};

