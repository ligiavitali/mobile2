import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { 
  Card, 
  Title, 
  Button, 
  Paragraph,
  Menu,
  Divider,
  Switch,
  List
} from 'react-native-paper';
import { getFrequencia, saveFrequencia } from '../services/frequenciaService';
import { getAlunos } from '../services/alunosService';
import { getTurmas } from '../services/turmasService';

const FrequenciaScreen = () => {
  const [alunos, setAlunos] = useState([]);
  const [turmas, setTurmas] = useState([]);
  const [selectedTurma, setSelectedTurma] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [frequenciaData, setFrequenciaData] = useState({});
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const alunosData = await getAlunos();
    const turmasData = await getTurmas();
    setAlunos(alunosData);
    setTurmas(turmasData);
  };

  const getAlunosDaTurma = () => {
    if (!selectedTurma) return [];
    return alunos.filter(aluno => aluno.turmaId === selectedTurma.id);
  };

  const togglePresenca = (alunoId) => {
    setFrequenciaData(prev => ({
      ...prev,
      [alunoId]: !prev[alunoId]
    }));
  };

  const salvarFrequencia = async () => {
    if (!selectedTurma) {
      Alert.alert('Erro', 'Selecione uma turma primeiro');
      return;
    }

    const alunosDaTurma = getAlunosDaTurma();
    
    try {
      for (const aluno of alunosDaTurma) {
        const presente = frequenciaData[aluno.id] || false;
        await saveFrequencia({
          alunoId: aluno.id,
          turmaId: selectedTurma.id,
          data: currentDate,
          presente: presente
        });
      }
      
      Alert.alert('Sucesso', 'Frequência salva com sucesso!');
      setFrequenciaData({});
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar frequência');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Title style={styles.title}>Registrar Frequência</Title>
        
        <Card style={styles.card}>
          <Card.Content>
            <Paragraph>Data: {new Date(currentDate).toLocaleDateString('pt-BR')}</Paragraph>
            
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
                    setFrequenciaData({});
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
              <Title>Alunos da Turma: {selectedTurma.nome}</Title>
              
              {getAlunosDaTurma().length === 0 ? (
                <Paragraph>Nenhum aluno cadastrado nesta turma</Paragraph>
              ) : (
                getAlunosDaTurma().map((aluno) => (
                  <List.Item
                    key={aluno.id}
                    title={aluno.nome}
                    description={`Matrícula: ${aluno.matricula}`}
                    right={() => (
                      <Switch
                        value={frequenciaData[aluno.id] || false}
                        onValueChange={() => togglePresenca(aluno.id)}
                      />
                    )}
                  />
                ))
              )}
              
              {getAlunosDaTurma().length > 0 && (
                <Button 
                  mode="contained" 
                  onPress={salvarFrequencia}
                  style={styles.saveButton}
                >
                  Salvar Frequência
                </Button>
              )}
            </Card.Content>
          </Card>
        )}
      </ScrollView>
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
  turmaSelector: {
    marginTop: 10,
  },
  saveButton: {
    marginTop: 20,
  },
});

export default FrequenciaScreen;


