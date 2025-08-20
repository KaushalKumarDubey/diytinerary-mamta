import React from 'react';
import {Image} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Home} from '../Home';
import {Download} from '../Download';
import {Profile} from '../Profile';
import {Favourite} from '../Favourite';
const Tab = createBottomTabNavigator();

export const DashboardScreen = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        showLabel: false,
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          showLabel: false,
          tabBarIcon: ({color, size, focused}) => (
            <Image
              source={require('../../assets/images/home.png')}
              style={{
                width: 20,
                height: 20,
                resizeMode: 'contain',
                tintColor: focused ? '#000' : '#828282',
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Download"
        component={Download}
        options={{
          showLabel: false,
          tabBarIcon: ({color, size, focused}) => (
            <Image
              source={require('../../assets/images/download.png')}
              style={{
                width: 20,
                height: 20,
                resizeMode: 'contain',
                tintColor: focused ? '#000' : '#828282',
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Favourite"
        component={Favourite}
        options={{
          showLabel: false,
          tabBarIcon: ({color, size, focused}) => (
            <Image
              source={require('../../assets/images/heart.png')}
              style={{
                width: 20,
                height: 20,
                resizeMode: 'contain',
                tintColor: focused ? '#000' : '#828282',
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          showLabel: false,
          tabBarIcon: ({color, size, focused}) => (
            <Image
              source={require('../../assets/images/user.png')}
              style={{
                width: 20,
                height: 20,
                resizeMode: 'contain',
                tintColor: focused ? '#000' : '#828282',
              }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
