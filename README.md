# Professor App - Aplicativo React Native

## Descrição
Aplicativo desenvolvido em React Native com Expo para professores gerenciarem turmas, alunos, frequência e notas.

## Funcionalidades Implementadas

### ✅ Requisitos Técnicos Atendidos

#### 1. Componentes e Bibliotecas (2,0 pontos)
- **React Native Components**: View, Text, ScrollView, Alert, StyleSheet
- **React Native Paper**: Card, Title, Button, TextInput, FAB, Dialog, Portal, Paragraph, Menu, Switch, List
- **React Navigation**: NavigationContainer, createStackNavigator
- **React Hook Form**: Não implementado (pode ser adicionado)
- **AsyncStorage**: Implementado para persistência local
- **Múltiplas telas**: Login, Dashboard, Turmas, Alunos, Frequência, Notas

#### 2. CRUDs Completos (3,0 pontos)
1. **Turmas**: Create, Read, Update, Delete (5 campos: nome, codigo, disciplina, periodo, sala)
2. **Alunos**: Create, Read, Update, Delete (5 campos: nome, matricula, email, telefone, turmaId)
3. **Frequência**: Create, Read, Update, Delete (4 campos: alunoId, turmaId, data, presente)
4. **Notas**: Create, Read, Update, Delete (5 campos: alunoId, turmaId, disciplina, valor, tipo)
5. **Login**: Simulação de autenticação (2 campos: email, senha)

#### 3. Tela Diferenciada (1,0 pontos)
- **Dashboard**: Tela com estatísticas mostrando total de turmas e alunos cadastrados

### 🎨 Interface e Usabilidade
- Design limpo e profissional usando React Native Paper
- Navegação intuitiva entre telas
- Formulários com validação
- Confirmações para exclusões
- Feedback visual para o usuário

## Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
├── screens/            # Telas do aplicativo
│   ├── LoginScreen.js
│   ├── DashboardScreen.js
│   ├── TurmasScreen.js
│   ├── AlunosScreen.js
│   ├── FrequenciaScreen.js
│   └── NotasScreen.js
├── navigation/         # Configuração de navegação
│   └── AppNavigator.js
├── services/          # Serviços para gerenciar dados
│   ├── storageService.js
│   ├── turmasService.js
│   ├── alunosService.js
│   ├── frequenciaService.js
│   └── notasService.js
├── utils/             # Utilitários
├── hooks/             # Hooks customizados
├── assets/            # Imagens e recursos
└── data/              # Dados iniciais
```

## Como Executar

### Pré-requisitos
- Node.js instalado
- Expo CLI instalado globalmente: `npm install -g @expo/cli`

### Instalação
1. Clone o repositório
2. Navegue até a pasta do projeto: `cd professorApp`
3. Instale as dependências: `npm install`

### Execução
- **Web**: `npm run web`
- **Android**: `npm run android` (requer Android Studio)
- **iOS**: `npm run ios` (requer macOS e Xcode)

## Credenciais de Login
- **Email**: professor@escola.com
- **Senha**: 123456

## Tecnologias Utilizadas
- React Native
- Expo
- React Navigation
- React Native Paper
- AsyncStorage
- JavaScript ES6+

## Funcionalidades Detalhadas

### Login
- Autenticação simples com email e senha
- Validação de campos obrigatórios
- Redirecionamento para Dashboard após login

### Dashboard
- Visão geral com estatísticas
- Contadores de turmas e alunos
- Navegação rápida para outras telas

### Gerenciar Turmas
- Listar todas as turmas
- Adicionar nova turma
- Editar turma existente
- Excluir turma com confirmação
- Campos: Nome, Código, Disciplina, Período, Sala

### Gerenciar Alunos
- Listar todos os alunos
- Adicionar novo aluno
- Editar aluno existente
- Excluir aluno com confirmação
- Associar aluno a uma turma
- Campos: Nome, Matrícula, Email, Telefone, Turma

### Registrar Frequência
- Selecionar turma
- Listar alunos da turma
- Marcar presença/ausência com switch
- Salvar frequência por data
- Data automática (atual)

### Lançar Notas
- Selecionar turma
- Adicionar notas para alunos
- Editar notas existentes
- Excluir notas com confirmação
- Validação de nota (0-10)
- Campos: Aluno, Disciplina, Nota, Tipo de Avaliação

## Persistência de Dados
- Utiliza AsyncStorage para armazenamento local
- Dados persistem entre sessões do aplicativo
- Estrutura JSON para cada entidade

## Melhorias Futuras
- Integração com API real
- Relatórios de frequência e notas
- Gráficos e estatísticas avançadas
- Notificações push
- Sincronização em nuvem
- Validação com React Hook Form e Zod
- Máscaras de input
- Temas personalizáveis

