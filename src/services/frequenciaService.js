import { saveData, getData } from './storageService';

const FREQUENCIA_KEY = 'frequencia';

export const getFrequencia = async () => {
  const frequencia = await getData(FREQUENCIA_KEY);
  return frequencia || [];
};

export const saveFrequencia = async (frequencia) => {
  const frequencias = await getFrequencia();
  const newFrequencia = {
    id: Date.now().toString(),
    ...frequencia,
  };
  frequencias.push(newFrequencia);
  await saveData(FREQUENCIA_KEY, frequencias);
  return newFrequencia;
};

export const updateFrequencia = async (id, updatedFrequencia) => {
  const frequencias = await getFrequencia();
  const index = frequencias.findIndex(freq => freq.id === id);
  if (index !== -1) {
    frequencias[index] = { ...frequencias[index], ...updatedFrequencia };
    await saveData(FREQUENCIA_KEY, frequencias);
    return frequencias[index];
  }
  return null;
};

export const deleteFrequencia = async (id) => {
  const frequencias = await getFrequencia();
  const filteredFrequencias = frequencias.filter(freq => freq.id !== id);
  await saveData(FREQUENCIA_KEY, filteredFrequencias);
  return true;
};

