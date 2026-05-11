import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ScannerScreen from '../screens/ScannerScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import UpdateStockScreen from '../screens/UpdateStockScreen';
import SuccessScreen from '../screens/SuccessScreen';
import ProductNotFoundScreen from '../screens/ProductNotFoundScreen';
import AddProductScreen from '../screens/AddProductScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProductsScreen from '../screens/ProductsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { RootStackParamList, TabParamList } from '../utils/types';
import { colors } from '../utils/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarStyle: { height: 64, paddingTop: 7, paddingBottom: 8 },
        tabBarIcon: ({ color, size }) => {
          const icons: Record<keyof TabParamList, any> = {
            Scanner: 'barcode-scan',
            History: 'history',
            Products: 'package-variant-closed',
            Settings: 'cog-outline',
          };
          return <MaterialCommunityIcons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Scanner" component={ScannerScreen} options={{ tabBarLabel: 'Scan' }} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Products" component={ProductsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        <Stack.Screen name="UpdateStock" component={UpdateStockScreen} />
        <Stack.Screen name="Success" component={SuccessScreen} />
        <Stack.Screen name="ProductNotFound" component={ProductNotFoundScreen} />
        <Stack.Screen name="AddProduct" component={AddProductScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
