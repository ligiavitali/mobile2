import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Button, FAB } from 'react-native-paper';
import { getTurmas } from '../services/turmasService';
import { getAlunos } from '../services/alunosService';

const DashboardScreen = ({ navigation }) => {
  const [stats, setStats] = useState({
    totalTurmas: 0,
    totalAlunos: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const turmas = await getTurmas();
    const alunos = await getAlunos();
    
    setStats({
      totalTurmas: turmas.length,
      totalAlunos: alunos.length,
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Title style={styles.title}>Dashboard do Professor</Title>
        
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Card.Content>
              <Title>{stats.totalTurmas}</Title>
              <Paragraph>Turmas</Paragraph>
            </Card.Content>
          </Card>
          
          <Card style={styles.statCard}>
            <Card.Content>
              <Title>{stats.totalAlunos}</Title>
              <Paragraph>Alunos</Paragraph>
            </Card.Content>
          </Card>
        </View>

        <View style={styles.buttonsContainer}>
          <Button 
            mode="contained" 
            style={styles.button}
            onPress={() => navigation.navigate('Turmas')}
          >
            Gerenciar Turmas
          </Button>
          
          <Button 
            mode="contained" 
            style={styles.button}
            onPress={() => navigation.navigate('Alunos')}
          >
            Gerenciar Alunos
          </Button>
          
          <Button 
            mode="contained" 
            style={styles.button}
            onPress={() => navigation.navigate('Frequencia')}
          >
            Registrar Frequência
          </Button>
          
          <Button 
            mode="contained" 
            style={styles.button}
            onPress={() => navigation.navigate('Notas')}
          >
            Lançar Notas
          </Button>
        </View>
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
    marginBottom: 30,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 5,
  },
  buttonsContainer: {
    gap: 15,
  },
  button: {
    marginVertical: 5,
  },
});

export default DashboardScreen;


