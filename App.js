import React from 'react'; 
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import HabitDetailScreen from './screens/HabitDetailScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Tabs (parte interna de la app)
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FF8FAB' },
        headerTintColor: '#fff'
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Stack principal
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        
        {/* LOGIN */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        {/* APP (Tabs) */}
        <Stack.Screen 
          name="Main" 
          component={Tabs}
          options={{ headerShown: false }}
        />

        {/* DETALLE */}
        <Stack.Screen 
          name="Detalle" 
          component={HabitDetailScreen}
          options={{
            title: 'Detalle 💖',
            headerStyle: { backgroundColor: '#FF8FAB' },
            headerTintColor: '#fff'
          }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}