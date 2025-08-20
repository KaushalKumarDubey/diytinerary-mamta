import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {DashboardScreen} from '../screens/dashboard';
import {ProductDetailsScreen} from '../screens/productDetails';
import {LoginScreen} from '../screens/login';
import {PdfView} from '../screens/PdfView';
import {useStore} from '../hooks/useStore';
import {UserDetails} from '../screens/UserDetails';
import {Views} from '../screens/Views';
import {ForgotPasswordScreen} from '../screens/ForgotPassword';
import {OrderListScreen} from '../screens/Orders';
import { InvoiceView } from '../screens/InvoiceView';
const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  const {authToken} = useStore();
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="LogIn" component={LoginScreen} />
        <Stack.Screen name="Details" component={ProductDetailsScreen} />
        <Stack.Screen name="PdfView" component={PdfView} />
        <Stack.Screen name="UserDetails" component={UserDetails} />
        <Stack.Screen name="Views" component={Views} />
        <Stack.Screen name="OrderList" component={OrderListScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="InvoiceView" component={InvoiceView} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
