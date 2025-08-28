import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { 
  Card, 
  Title, 
  Button, 
  TextInput,
  Paragraph,
  Menu,
  Divider,
  List,
  FAB,
  Dialog,
  Portal
} from 'react-native-paper';
import { getNotas, saveNota, updateNota, deleteNota } from '../services/notasService';
import { getAlunos } from '../services/alunosService';
import { getTurmas } from '../services/turmasService';

const NotasScreen = () => {
  const [alunos, setAlunos] = useState([]);
  const [turmas, setTurmas] = useState([]);
  const [notas, setNotas] = useState([]);
  const [selectedTurma, setSelectedTurma] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [alunoMenuVisible, setAlunoMenuVisible] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [editingNota, setEditingNota] = useState(null);
  const [formData, setFormData] = useState({
    alunoId: '',
    disciplina: '',
    valor: '',
    tipo: 'Prova'
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const alunosData = await getAlunos();
    const turmasData = await getTurmas();
    const notasData = await getNotas();
    setAlunos(alunosData);
    setTurmas(turmasData);
    setNotas(notasData);
  };

  const getAlunosDaTurma = () => {
    if (!selectedTurma) return [];
    return alunos.filter(aluno => aluno.turmaId === selectedTurma.id);
  };

  const getNotasDaTurma = () => {
    if (!selectedTurma) return [];
    const alunosDaTurma = getAlunosDaTurma();
    return notas.filter(nota => 
      alunosDaTurma.some(aluno => aluno.id === nota.alunoId)
    );
  };

  const getAlunoNome = (alunoId) => {
    const aluno = alunos.find(a => a.id === alunoId);
    return aluno ? aluno.nome : 'Aluno não encontrado';
  };

  const handleSave = async () => {
    if (!formData.alunoId || !formData.disciplina || !formData.valor) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos obrigatórios');
      return;
    }

    const valor = parseFloat(formData.valor);
    if (isNaN(valor) || valor < 0 || valor > 10) {
      Alert.alert('Erro', 'A nota deve ser um número entre 0 e 10');
      return;
    }

    try {
      const notaData = {
        ...formData,
        turmaId: selectedTurma.id,
        valor: valor
      };

      if (editingNota) {
        await updateNota(editingNota.id, notaData);
      } else {
        await saveNota(notaData);
      }
      
      setDialogVisible(false);
      resetForm();
      loadData();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar nota');
    }
  };

  const handleEdit = (nota) => {
    setEditingNota(nota);
    setFormData({
      alunoId: nota.alunoId,
      disciplina: nota.disciplina,
      valor: nota.valor.toString(),
      tipo: nota.tipo || 'Prova'
    });
    setDialogVisible(true);
  };

  const handleDelete = (nota) => {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja excluir a nota de ${getAlunoNome(nota.alunoId)}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive',
          onPress: async () => {
            await deleteNota(nota.id);
            loadData();
          }
        }
      ]
    );
  };

  const resetForm = () => {
    setFormData({
      alunoId: '',
      disciplina: '',
      valor: '',
      tipo: 'Prova'
    });
    setEditingNota(null);
  };

  const openDialog = () => {
    if (!selectedTurma) {
      Alert.alert('Erro', 'Selecione uma turma primeiro');
      return;
    }
    resetForm();
    setDialogVisible(true);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Title style={styles.title}>Lançar Notas</Title>
        
        <Card style={styles.card}>
          <Card.Content>
            <Menu
              visible={menuVisible}
              onDismiss={() => setMenuVisible(false)}
              anchor={
                <Button 
                  mode="outlined" 
                  onPress={() => setMenuVisible(true)}
                  style={styles.turmaSelector}
                >
                  {selectedTurma ? selectedTurma.nome : 'Selecionar Turma'}
                </Button>
              }
            >
              {turmas.map((turma) => (
                <Menu.Item
                  key={turma.id}
                  onPress={() => {
                    setSelectedTurma(turma);
                    setMenuVisible(false);
                  }}
                  title={turma.nome}
                />
              ))}
            </Menu>
          </Card.Content>
        </Card>

        {selectedTurma && (
          <Card style={styles.card}>
            <Card.Content>
              <Title>Notas da Turma: {selectedTurma.nome}</Title>
              
              {getNotasDaTurma().length === 0 ? (
                <Paragraph>Nenhuma nota lançada para esta turma</Paragraph>
              ) : (
                getNotasDaTurma().map((nota) => (
                  <Card key={nota.id} style={styles.notaCard}>
                    <Card.Content>
                      <Title>{getAlunoNome(nota.alunoId)}</Title>
                      <Paragraph>Disciplina: {nota.disciplina}</Paragraph>
                      <Paragraph>Tipo: {nota.tipo}</Paragraph>
                      <Paragraph>Nota: {nota.valor}</Paragraph>
                    </Card.Content>
                    <Card.Actions>
                      <Button onPress={() => handleEdit(nota)}>Editar</Button>
                      <Button onPress={() => handleDelete(nota)}>Excluir</Button>
                    </Card.Actions>
                  </Card>
                ))
              )}
            </Card.Content>
          </Card>
        )}
      </ScrollView>

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={openDialog}
      />

      <Portal>
        <Dialog visible={dialogVisible} onDismiss={() => setDialogVisible(false)}>
          <Dialog.Title>
            {editingNota ? 'Editar Nota' : 'Nova Nota'}
          </Dialog.Title>
          <Dialog.Content>
            <Menu
              visible={alunoMenuVisible}
              onDismiss={() => setAlunoMenuVisible(false)}
              anchor={
                <Button 
                  mode="outlined" 
                  onPress={() => setAlunoMenuVisible(true)}
                  style={styles.input}
                >
                  {formData.alunoId ? getAlunoNome(formData.alunoId) : 'Selecionar Aluno'}
                </Button>
              }
            >
              {getAlunosDaTurma().map((aluno) => (
                <Menu.Item
                  key={aluno.id}
                  onPress={() => {
                    setFormData({...formData, alunoId: aluno.id});
                    setAlunoMenuVisible(false);
                  }}
                  title={aluno.nome}
                />
              ))}
            </Menu>

            <TextInput
              label="Disciplina *"
              value={formData.disciplina}
              onChangeText={(text) => setFormData({...formData, disciplina: text})}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Nota (0-10) *"
              value={formData.valor}
              onChangeText={(text) => setFormData({...formData, valor: text})}
              mode="outlined"
              style={styles.input}
              keyboardType="numeric"
            />

            <TextInput
              label="Tipo de Avaliação"
              value={formData.tipo}
              onChangeText={(text) => setFormData({...formData, tipo: text})}
              mode="outlined"
              style={styles.input}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDialogVisible(false)}>Cancelar</Button>
            <Button onPress={handleSave}>Salvar</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    marginBottom: 15,
  },
  notaCard: {
    marginBottom: 10,
  },
  turmaSelector: {
    marginTop: 10,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
  input: {
    marginBottom: 10,
  },
});

export default NotasScreen;

