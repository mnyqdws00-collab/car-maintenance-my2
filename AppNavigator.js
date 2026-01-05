import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import AuthScreen from './AuthScreen';
import DashboardScreen from './DashboardScreen';
import AddServiceScreen from './AddServiceScreen';
import AddFuelScreen from './AddFuelScreen';
const Stack = createNativeStackNavigator();
export default function AppNavigator() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { const unsub = onAuthStateChanged(auth, currentUser => { setUser(currentUser); setLoading(false); }); return unsub; }, []);
  if (loading) return null;
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (<Stack.Screen name="Auth" component={AuthScreen} />) : (<>
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="AddService" component={AddServiceScreen} />
          <Stack.Screen name="AddFuel" component={AddFuelScreen} />
        </>)}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
