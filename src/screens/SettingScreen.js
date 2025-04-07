import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  Image,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';

const SrttingScreen = ({ navigation }) => {
  const fonts = useFont();

  const handlePolicy = () => {
    Linking.openURL('https://gitfunzz.xyz/cricketgame-policy');
  };

  const handleTerms = () => {
    Linking.openURL('https://gitfunzz.xyz/cricketgame-terms');
  };

  return (
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.background}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <View style={styles.wrapperPolicy}>
            <View style={styles.imageContainer}>
              <Image style={styles.img} source={require('../../assets/terms.png')} />
            </View>
            <TouchableOpacity onPress={handleTerms}>
              <Text style={[styles.text, { fontFamily: fonts.regular }]}>Terms of Service</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.wrapperPolicy}>
            <View style={styles.imageContainer}>
              <Image style={styles.img} source={require('../../assets/privacy.png')} />
            </View>
            <TouchableOpacity onPress={handlePolicy}>
              <Text style={[styles.text, { fontFamily: fonts.regular }]}>Privacy Policy</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    alignItems: 'center',
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
    marginLeft: 40,
    gap: 40,
    width: '100%',
  },
  wrapperPolicy: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start', 
    width: '100%', 
  },
  imageContainer: {
    width: 40,
    height: 25, 
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10, 
  },
  img: {
    height: 25,
    width: 25,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 22,
    color: '#fff',
    textAlign: 'left',
    fontWeight: 900,
  },
});

export default SrttingScreen;