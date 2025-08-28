import { saveData, getData } from './storageService';

const NOTAS_KEY = 'notas';

export const getNotas = async () => {
  const notas = await getData(NOTAS_KEY);
  return notas || [];
};

export const saveNota = async (nota) => {
  const notas = await getNotas();
  const newNota = {
    id: Date.now().toString(),
    ...nota,
  };
  notas.push(newNota);
  await saveData(NOTAS_KEY, notas);
  return newNota;
};

export const updateNota = async (id, updatedNota) => {
  const notas = await getNotas();
  const index = notas.findIndex(nota => nota.id === id);
  if (index !== -1) {
    notas[index] = { ...notas[index], ...updatedNota };
    await saveData(NOTAS_KEY, notas);
    return notas[index];
  }
  return null;
};

export const deleteNota = async (id) => {
  const notas = await getNotas();
  const filteredNotas = notas.filter(nota => nota.id !== id);
  await saveData(NOTAS_KEY, filteredNotas);
  return true;
};

