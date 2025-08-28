import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import TurmasScreen from '../screens/TurmasScreen';
import AlunosScreen from '../screens/AlunosScreen';
import FrequenciaScreen from '../screens/FrequenciaScreen';
import NotasScreen from '../screens/NotasScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Dashboard' }} />
      <Stack.Screen name="Turmas" component={TurmasScreen} options={{ title: 'Gerenciar Turmas' }} />
      <Stack.Screen name="Alunos" component={AlunosScreen} options={{ title: 'Gerenciar Alunos' }} />
      <Stack.Screen name="Frequencia" component={FrequenciaScreen} options={{ title: 'Registrar Frequência' }} />
      <Stack.Screen name="Notas" component={NotasScreen} options={{ title: 'Lançar Notas' }} />
    </Stack.Navigator>
  );
};

export default AppNavigator;


