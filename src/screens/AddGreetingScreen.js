import React, { useState, useContext } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { GreetingContext } from '../context/GreetingProvider';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header'

const AddGreetingScreen = () => {
  const [text, setText] = useState('');
  const fonts = useFont();
  const { addGreeting } = useContext(GreetingContext);
  const navigation = useNavigation();

  const handleSave = () => {
    if (text.trim()) {
      addGreeting({ id: Date.now().toString(), text: text.trim() }); 
      navigation.goBack(); 
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.background}
    >
         <Header
          title="Add own greetings"
          arrow={true}
          like={false} 
          save={true}  
          onSave={handleSave} 
        />
      <SafeAreaView style={styles.container}>

        <TextInput
          style={[styles.input, { fontFamily: fonts.regular }]}
          multiline
          placeholder="Enter your greeting here..."
          placeholderTextColor="rgba(255, 255, 255, 0.6)"
          value={text}
          onChangeText={setText}
        />

      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 1,
    padding: 10,
  },
  backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(0, 84, 179, 0.8)', 
    borderRadius: 17,
    padding: 20,
    fontSize: 18,
    color: '#FFFFFF',
    textAlignVertical: 'top',
    margin: 20,
    marginTop: -40, 
  },
  saveButton: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    padding: 15,
  },
  saveIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
});

export default AddGreetingScreen;