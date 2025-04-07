import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image,
  Dimensions,
  ScrollView,
  ImageBackground,
} from 'react-native';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';

const { width } = Dimensions.get('window');

const CongratulationScreen = ({ route, navigation }) => {
  const fonts = useFont();
  const item = route.params.category;

   const handleCopyText = () => {
      Clipboard.setString(item.text); 
    };

  return (
    <ImageBackground
      source={require('../../assets/bg.png')} 
      style={styles.background}
    >
       <Header 
        arrow={true}
        like={true}
        greeting={item}
        title={route.params.title} 
      />
    <SafeAreaView style={styles.container}>
     <Image source={require('../../assets/listHeader.png')} style={styles.headerImage} />
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={ item.fullImg } style={styles.categoryImage} />
        <View style={styles.categoryCard}>
           <Text 
            style={[styles.categoryText, { fontFamily: fonts.regular }]}>
                {item.text}
            </Text>
        </View>
         
        <TouchableOpacity
        style={styles.buttonCopy}
          onPress={handleCopyText}
        >
          <Image source={require('../../assets/bigCopy.png')} style={styles.img} />
        </TouchableOpacity>
      </ScrollView>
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
  headerImage: {
    resizeMode: 'cover',
    marginVertical: 20,
    marginTop: -40,
},
  img: {
    resizeMode: 'cover',
},
  categoryCard: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0054B3', 
    marginVertical: 10,
    marginHorizontal: 10,
    overflow: 'hidden', 
    borderRadius: 17,
    padding: 10,
  },
categoryText: { 
  fontSize: 16,
  color: '#fff', 
  marginTop: 10,
  flexShrink: 1,
  lineHeight:25,
  textAlign: 'center',
},
buttonCopy: {
  marginTop: 'auto',
  marginBottom: 80,
}
});

export default CongratulationScreen;
