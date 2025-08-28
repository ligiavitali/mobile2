import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { 
  Card, 
  Title, 
  Button, 
  TextInput, 
  List, 
  FAB, 
  Dialog, 
  Portal,
  Paragraph 
} from 'react-native-paper';
import { getTurmas, saveTurma, updateTurma, deleteTurma } from '../services/turmasService';

const TurmasScreen = () => {
  const [turmas, setTurmas] = useState([]);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [editingTurma, setEditingTurma] = useState(null);
  const [formData, setFormData] = useState({
    nome: '',
    codigo: '',
    disciplina: '',
    periodo: '',
    sala: ''
  });

  useEffect(() => {
    loadTurmas();
  }, []);

  const loadTurmas = async () => {
    const turmasData = await getTurmas();
    setTurmas(turmasData);
  };

  const handleSave = async () => {
    if (!formData.nome || !formData.codigo || !formData.disciplina) {
      Alert.alert('Erro', 'Por favor, preencha os campos obrigatórios');
      return;
    }

    try {
      if (editingTurma) {
        await updateTurma(editingTurma.id, formData);
      } else {
        await saveTurma(formData);
      }
      
      setDialogVisible(false);
      resetForm();
      loadTurmas();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar turma');
    }
  };

  const handleEdit = (turma) => {
    setEditingTurma(turma);
    setFormData({
      nome: turma.nome,
      codigo: turma.codigo,
      disciplina: turma.disciplina,
      periodo: turma.periodo || '',
      sala: turma.sala || ''
    });
    setDialogVisible(true);
  };

  const handleDelete = (turma) => {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja excluir a turma ${turma.nome}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive',
          onPress: async () => {
            await deleteTurma(turma.id);
            loadTurmas();
          }
        }
      ]
    );
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      codigo: '',
      disciplina: '',
      periodo: '',
      sala: ''
    });
    setEditingTurma(null);
  };

  const openDialog = () => {
    resetForm();
    setDialogVisible(true);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Title style={styles.title}>Gerenciar Turmas</Title>
        
        {turmas.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Paragraph>Nenhuma turma cadastrada</Paragraph>
            </Card.Content>
          </Card>
        ) : (
          turmas.map((turma) => (
            <Card key={turma.id} style={styles.turmaCard}>
              <Card.Content>
                <Title>{turma.nome}</Title>
                <Paragraph>Código: {turma.codigo}</Paragraph>
                <Paragraph>Disciplina: {turma.disciplina}</Paragraph>
                {turma.periodo && <Paragraph>Período: {turma.periodo}</Paragraph>}
                {turma.sala && <Paragraph>Sala: {turma.sala}</Paragraph>}
              </Card.Content>
              <Card.Actions>
                <Button onPress={() => handleEdit(turma)}>Editar</Button>
                <Button onPress={() => handleDelete(turma)}>Excluir</Button>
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
            {editingTurma ? 'Editar Turma' : 'Nova Turma'}
          </Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Nome da Turma *"
              value={formData.nome}
              onChangeText={(text) => setFormData({...formData, nome: text})}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Código *"
              value={formData.codigo}
              onChangeText={(text) => setFormData({...formData, codigo: text})}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Disciplina *"
              value={formData.disciplina}
              onChangeText={(text) => setFormData({...formData, disciplina: text})}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Período"
              value={formData.periodo}
              onChangeText={(text) => setFormData({...formData, periodo: text})}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Sala"
              value={formData.sala}
              onChangeText={(text) => setFormData({...formData, sala: text})}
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
  turmaCard: {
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

export default TurmasScreen;

