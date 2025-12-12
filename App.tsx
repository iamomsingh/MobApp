import { Provider as PaperProvider } from 'react-native-paper';
import { useColorScheme } from 'react-native';
import FormScreen from './Screen/FormScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DetailsScreen from './Screen/DetailsScreen';

const Stack = createNativeStackNavigator();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <PaperProvider>
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Form"
        // screenOptions={{
        //   headerShown: false,
        // }}
        >
          <Stack.Screen name="Form" component={FormScreen} />
          <Stack.Screen name="Details" component={DetailsScreen} />
        </Stack.Navigator>
    </NavigationContainer>
    </PaperProvider>
  );
}


export default App;
