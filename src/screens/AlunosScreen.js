import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { 
  Card, 
  Title, 
  Button, 
  TextInput, 
  FAB, 
  Dialog, 
  Portal,
  Paragraph,
  Menu,
  Divider
} from 'react-native-paper';
import { getAlunos, saveAluno, updateAluno, deleteAluno } from '../services/alunosService';
import { getTurmas } from '../services/turmasService';

const AlunosScreen = () => {
  const [alunos, setAlunos] = useState([]);
  const [turmas, setTurmas] = useState([]);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [editingAluno, setEditingAluno] = useState(null);
  const [formData, setFormData] = useState({
    nome: '',
    matricula: '',
    email: '',
    telefone: '',
    turmaId: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const alunosData = await getAlunos();
    const turmasData = await getTurmas();
    setAlunos(alunosData);
    setTurmas(turmasData);
  };

  const getTurmaNome = (turmaId) => {
    const turma = turmas.find(t => t.id === turmaId);
    return turma ? turma.nome : 'Sem turma';
  };

  const handleSave = async () => {
    if (!formData.nome || !formData.matricula || !formData.email) {
      Alert.alert('Erro', 'Por favor, preencha os campos obrigatórios');
      return;
    }

    try {
      if (editingAluno) {
        await updateAluno(editingAluno.id, formData);
      } else {
        await saveAluno(formData);
      }
      
      setDialogVisible(false);
      resetForm();
      loadData();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar aluno');
    }
  };

  const handleEdit = (aluno) => {
    setEditingAluno(aluno);
    setFormData({
      nome: aluno.nome,
      matricula: aluno.matricula,
      email: aluno.email,
      telefone: aluno.telefone || '',
      turmaId: aluno.turmaId || ''
    });
    setDialogVisible(true);
  };

  const handleDelete = (aluno) => {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja excluir o aluno ${aluno.nome}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive',
          onPress: async () => {
            await deleteAluno(aluno.id);
            loadData();
          }
        }
      ]
    );
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      matricula: '',
      email: '',
      telefone: '',
      turmaId: ''
    });
    setEditingAluno(null);
  };

  const openDialog = () => {
    resetForm();
    setDialogVisible(true);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Title style={styles.title}>Gerenciar Alunos</Title>
        
        {alunos.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Paragraph>Nenhum aluno cadastrado</Paragraph>
            </Card.Content>
          </Card>
        ) : (
          alunos.map((aluno) => (
            <Card key={aluno.id} style={styles.alunoCard}>
              <Card.Content>
                <Title>{aluno.nome}</Title>
                <Paragraph>Matrícula: {aluno.matricula}</Paragraph>
                <Paragraph>Email: {aluno.email}</Paragraph>
                {aluno.telefone && <Paragraph>Telefone: {aluno.telefone}</Paragraph>}
                <Paragraph>Turma: {getTurmaNome(aluno.turmaId)}</Paragraph>
              </Card.Content>
              <Card.Actions>
                <Button onPress={() => handleEdit(aluno)}>Editar</Button>
                <Button onPress={() => handleDelete(aluno)}>Excluir</Button>
              </Card.Actions>
            </Card>
          ))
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
            {editingAluno ? 'Editar Aluno' : 'Novo Aluno'}
          </Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Nome do Aluno *"
              value={formData.nome}
              onChangeText={(text) => setFormData({...formData, nome: text})}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Matrícula *"
              value={formData.matricula}
              onChangeText={(text) => setFormData({...formData, matricula: text})}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Email *"
              value={formData.email}
              onChangeText={(text) => setFormData({...formData, email: text})}
              mode="outlined"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              label="Telefone"
              value={formData.telefone}
              onChangeText={(text) => setFormData({...formData, telefone: text})}
              mode="outlined"
              style={styles.input}
              keyboardType="phone-pad"
            />
            
            <Menu
              visible={menuVisible}
              onDismiss={() => setMenuVisible(false)}
              anchor={
                <Button 
                  mode="outlined" 
                  onPress={() => setMenuVisible(true)}
                  style={styles.input}
                >
                  {formData.turmaId ? getTurmaNome(formData.turmaId) : 'Selecionar Turma'}
                </Button>
              }
            >
              <Menu.Item 
                onPress={() => {
                  setFormData({...formData, turmaId: ''});
                  setMenuVisible(false);
                }} 
                title="Sem turma" 
              />
              <Divider />
              {turmas.map((turma) => (
                <Menu.Item
                  key={turma.id}
                  onPress={() => {
                    setFormData({...formData, turmaId: turma.id});
                    setMenuVisible(false);
                  }}
                  title={turma.nome}
                />
              ))}
            </Menu>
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
  alunoCard: {
    marginBottom: 10,
  },
  emptyCard: {
    marginTop: 50,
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

export default AlunosScreen;


