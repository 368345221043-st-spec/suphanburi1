import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetaiScreen';
import AboutScreen from '../screens/AboutScreen';
import ResumeScreen from '../screens/ResumeScreen'; 


const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
return (
<Stack.Navigator>
<Stack.Screen name="Home" component={HomeScreen} />
<Stack.Screen name="Detail" component={DetailScreen} />
</Stack.Navigator>
);
}

export default function MainNavigator() {
return (
<Tab.Navigator>
<Tab.Screen name="Home" component={HomeStack} />
<Tab.Screen name="Resume" component={ResumeScreen} />
<Tab.Screen name="About" component={AboutScreen} />

</Tab.Navigator>
);
}    