import { StatusBar } from 'expo-status-bar';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import LetStart from './src/pages/Start';
import SignUp from './src/pages/Signup';
import SignIn from './src/pages/Signin';
import * as Font from 'expo-font';
import { useFonts } from 'expo-font';
import Home from './src/pages/Home';
import { Routes } from './src/routers';

export default function App() {

  const [fontsLoaded] = useFonts({
    'LexendDeca-Regular': require('./src/assets/font/LexendDeca-Regular.ttf'),
    'LexendDeca-Bold': require('./src/assets/font/LexendDeca-Bold.ttf'),
  });
  if (!fontsLoaded) {
    return null; // Ou um componente de carregamento
  }
  return (
    <ImageBackground style={StyleSheet.absoluteFill} source={require("./src/assets/bkgd.png")} resizeMode="cover" >
      <Routes />
      <StatusBar style="auto" />
      
    </ImageBackground>
  );
}


