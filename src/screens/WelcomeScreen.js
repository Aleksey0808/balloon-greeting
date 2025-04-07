import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  return (
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
          <Image source={require('../../assets/welcome.png')} style={styles.image} />

        <View style={styles.contentWrapper}>
          <Text style={[styles.title, { fontFamily: fonts.bold }]}>
            Spread Joy with Every Greeting!
          </Text>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>
            Your place for heartfelt greetings! Celebrate birthdays, weddings, anniversaries and more with personalized messages. Stay organized with note so you never miss a special moment. Create unique greetings with custom heartfelt words. Start sharing joy today!
          </Text>
        </View>
          <TouchableOpacity style={styles.nextButton} onPress={() => navigation.navigate('Home')}>
            <Text style={[styles.buttonText, { fontFamily: fonts.regular }]}>
              Let's Get Started!
            </Text>
          </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    padding: 20,
  },
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
  },
  image: {
    marginTop: 60,
    resizeMode: 'contain',
  },
  contentWrapper: {
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
  },
  nextButton: {
    width: '100%',
    backgroundColor: '#FD0791',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginBottom: 40,
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default WelcomeScreen;