/* eslint-disable react-native/no-inline-styles */
import {StyleSheet, Text, View, SafeAreaView, StatusBar} from 'react-native';
import TodoScreen from './screens/TodoScreen.jsx';
import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer} from '@react-navigation/native';
import 'react-native-gesture-handler';
import Dashboard from './screens/DashboardScreen';
import AddTodo from './screens/AddTodoScreen';
import Settings from './screens/SettingsScreen.jsx';
import Einkaufszettel from './screens/Einkaufszettel';
import Kochen from './screens/Kochen';
import Rezeptdatenbank from './screens/Rezeptedatenbank.jsx';
import AddRezept from './screens/AddRezeptScreen.jsx';
import UpdateTodo from './screens/UpdateTodoScreen';
import TodayScreen from './screens/TodayScreen.jsx';
import Artikeldatenbank from './screens/Artikeldatenbank.jsx';
import RezeptUpdate from './screens/UpdateRezeptScreen.jsx';
import {IconButton} from 'react-native-paper';
import Kochansicht from './screens/Kochansicht.jsx';

import { createTable as createTodoTable } from './components/TodoDB.js';
import { createTable as createRezeptTable } from './components/RezeptDB.jsx';
import { createTable as createEinkaufszettelTable } from './components/EinkaufszettelDB.jsx';
import { createTable as createKochenTable } from './components/KochenDB.jsx';
import { createTable as createArtikelTable } from './components/ArtikelDB.jsx';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function Root() {
  StatusBar.setBackgroundColor('#20469c');
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerStyle: {},
        drawerStatusBarAnimation: 'slide',
        headerStyle: {backgroundColor: '#1e90ff'},
      }}>
      <Drawer.Screen name="CareTaker" component={BotTab} />
      <Drawer.Screen name="Chefkoch-Rezepte" component={Dashboard} />
      <Drawer.Screen name="Rezeptdatenbank" component={Rezeptdatenbank} />
      <Drawer.Screen name="Artikeldatenbank" component={Artikeldatenbank} />
      <Drawer.Screen name="Einstellungen" component={Settings} />
    </Drawer.Navigator>
  );
}

function BotTab() {
  return (
    <Tab.Navigator
      screenOptions={{
        activeTintColor: '#4286de',
        inactiveTintColor: 'gray',
        style: {
          backgroundColor: '#1e90ff',
        },
      }}>
      <Tab.Screen
        name="Heute"
        component={TodayScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({focused, color, size}) => (
            <IconButton
              icon={focused ? 'calendar-today' : 'calendar-blank'}
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Todo"
        component={TodoScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({focused, color, size}) => (
            <IconButton
              icon={focused ? 'checkbox-marked' : 'checkbox-blank-outline'}
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Einkaufszettel"
        component={Einkaufszettel}
        options={{
          headerShown: false,
          tabBarIcon: ({focused, color, size}) => (
            <IconButton
              icon={focused ? 'cart' : 'cart-outline'}
              color={color}
              size={size}
            />
          ),
        }}
        tabBar={() => null}
      />
      <Tab.Screen
        name="Kochen"
        component={Kochen}
        options={{
          headerShown: false,
          tabBarIcon: ({focused, color, size}) => (
            <IconButton
              icon={focused ? 'food-apple' : 'food-fork-drink'}
              color={color}
              size={size}
            />
          ),
        }}
        tabBar={() => null}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  createTodoTable();
  createRezeptTable();
  createEinkaufszettelTable();
  createKochenTable();
  createArtikelTable();
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{headerStyle: {backgroundColor: '#4286de'}}}>
          <Stack.Screen
            name="Root"
            component={Root}
            options={{headerShown: false}}
          />
          <Stack.Screen name="Todo Hinzufügen" component={AddTodo} />
          <Stack.Screen name="Todo Updaten" component={UpdateTodo} />
          <Stack.Screen name="Rezept Updaten" component={RezeptUpdate} />
          <Stack.Screen name="Rezept Hinzufügen" component={AddRezept} />
          <Stack.Screen name="Kochansicht" component={Kochansicht}/>
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
