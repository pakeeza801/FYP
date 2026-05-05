
import React, { useEffect } from 'react';
import { View, StyleSheet, Image, ActivityIndicator, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {

  useEffect(() => {

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2500);

    return () => clearTimeout(timer);

  }, []);

  return (
    <View style={styles.container}>
      
      <Image
        source={require('../../assets/convobridge.png')}
        style={styles.logo}
      />

      <ActivityIndicator size="large" color="#4CAF50" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: width * 0.7,   // 🔥 LARGE LOGO
    height: width * 0.7,
    resizeMode: 'contain',
    marginBottom: 40
  },
});
