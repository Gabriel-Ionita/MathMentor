 import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProgressProvider } from './src/context/ProgressContext';
import HomeScreen from './src/screens/HomeScreen';
import GradeSelectScreen from './src/screens/GradeSelectScreen';
import TopicSelectScreen from './src/screens/TopicSelectScreen';
import ProblemScreen from './src/screens/ProblemScreen';
import ConceptsScreen from './src/screens/ConceptsScreen';
import Colors from './src/theme/colors';

const Stack = createNativeStackNavigator();

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primary,
    background: Colors.background,
    card: Colors.surface,
    text: Colors.textPrimary,
    border: Colors.border,
    notification: Colors.accent1,
  },
};

export default function App() {
  return (
    <ProgressProvider>
      <NavigationContainer theme={AppTheme}>
        <StatusBar style="dark" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: Colors.surface },
            headerTintColor: Colors.secondary,
            headerTitleStyle: { color: Colors.textPrimary },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Concepts" component={ConceptsScreen} />
          <Stack.Screen name="Grades" component={GradeSelectScreen} />
          <Stack.Screen name="Topics" component={TopicSelectScreen} />
          <Stack.Screen name="Problem" component={ProblemScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ProgressProvider>
  );
}
