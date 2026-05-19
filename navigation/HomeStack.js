import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen   from '../screens/HomeScreen';
import Detail   from '../screens/DetailScreen';
import Tab   from '../screens/Tab';
const Stack = createStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home"   component={HomeScreen}
        options={{ title: 'หน้าแรก' }} />
      <Stack.Screen name="Tab"   component={Tab}
        options={{ title: 'หน้าหลัก' }} />
      <Stack.Screen name="Detail"   component={Detail}
        options={{ title: 'รายละเอียด' }} />
    </Stack.Navigator>
  );
}