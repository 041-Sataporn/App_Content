import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStack     from './navigation/HomeStack';
import Detail   from './screens/DetailScreen';
import Tap   from './screens/Tab';
import Profile   from './screens/Profile';

import { Text, View, StyleSheet, Image } from 'react-native';
const Tab = createBottomTabNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen  
          name="HomeTab"            component={HomeStack}
          options={{ tabBarLabel: 'หน้าแรก', 
          tabBarIcon: () => <Text>🏠</Text> }}
        />
        <Tab.Screen
          name="TabTab"  component={Tap}
          options={{ tabBarLabel: 'หน้าหลัก',    tabBarIcon: () => <Text>🚪</Text>,
          headerShown: true,    headerTitle: 'หน้าหลัก' }}
        /> 
        <Tab.Screen
          name="DetailTab"  component={Detail}
          options={{ tabBarLabel: 'รายละเอียด',    tabBarIcon: () => <Text>📄</Text>,
          headerShown: true,    headerTitle: 'รายละเอียด' }}
        /> 
        <Tab.Screen
          name="ProfileTab"  component={Profile}
          options={{ tabBarLabel: 'โปรไฟล์',    tabBarIcon: () => <Text>👤</Text>,
          headerShown: true,    headerTitle: 'โปรไฟล์' }}
        /> 
      </Tab.Navigator>
    </NavigationContainer>
  );
}

