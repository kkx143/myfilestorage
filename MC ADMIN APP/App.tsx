import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider, useAuth } from './src/store/AuthContext';
import { COLORS } from './src/constants/theme';
import AppIcon from './src/components/AppIcon';

// Screens
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import MarketPricesScreen from './src/screens/MarketPricesScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import BuyersScreen from './src/screens/BuyersScreen';
import BuyerDetailScreen from './src/screens/BuyerDetailScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import OrderDetailScreen from './src/screens/OrderDetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack for Catalog (Products -> Detail)
function CatalogStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Products" component={ProductsScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
    </Stack.Navigator>
  );
}

// Stack for Users (Buyers -> Detail)
function UsersStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Buyers" component={BuyersScreen} />
      <Stack.Screen name="BuyerDetail" component={BuyerDetailScreen} />
    </Stack.Navigator>
  );
}

// Stack for Orders (Orders -> Detail)
function OrdersStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Orders" component={OrdersScreen} />
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
    </Stack.Navigator>
  );
}

// Main Bottom Tab Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: 'bold',
        },
        tabBarIcon: ({ color, focused }) => {
          let iconName: any = 'dashboard';
          if (route.name === 'Dashboard') iconName = 'dashboard';
          else if (route.name === 'CatalogStack') iconName = 'products';
          else if (route.name === 'UsersStack') iconName = 'users';
          else if (route.name === 'OrdersStack') iconName = 'orders';

          return <AppIcon name={iconName} size={focused ? 24 : 20} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ tabBarLabel: 'Dashboard' }}
      />
      <Tab.Screen
        name="CatalogStack"
        component={CatalogStack}
        options={{ tabBarLabel: 'Catalog' }}
      />
      <Tab.Screen
        name="UsersStack"
        component={UsersStack}
        options={{ tabBarLabel: 'Users' }}
      />
      <Tab.Screen
        name="OrdersStack"
        component={OrdersStack}
        options={{ tabBarLabel: 'Orders' }}
      />
    </Tab.Navigator>
  );
}

function NavigationRoot() {
  const { isAuthenticated, isAdminLoaded } = useAuth();

  if (!isAdminLoaded) {
    return null; // Keep splash loading or blank screen until session status loads
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="MarketPrices" component={MarketPricesScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
        <NavigationRoot />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
