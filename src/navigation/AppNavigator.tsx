import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import Step1BasicInfo from '../screens/Step1BasicInfo';
import Step2AddressInfo from '../screens/Step2AddressInfo';
import Step3Summary from '../screens/Step3Summary';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Step1" component={Step1BasicInfo} />
      <Stack.Screen name="Step2" component={Step2AddressInfo} />
      <Stack.Screen name="Step3" component={Step3Summary} />
    </Stack.Navigator>
  );
}
