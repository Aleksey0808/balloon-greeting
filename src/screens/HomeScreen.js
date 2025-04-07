import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import greetingsData from '../helpers/greetingsData';
import Header from '../components/Header.js'

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => navigation.navigate('List', { category: item })}
    >
      <ImageBackground
        source={item.image}
        style={styles.categoryImage}
        imageStyle={styles.imageStyle} 
      >
      </ImageBackground>
    </TouchableOpacity>
  );

  return (
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.background}
    >
      <Header />
      <SafeAreaView style={styles.container}>
      
        <Image source={require('../../assets/home/headerHome.png')} style={styles.headerImage} />
        <FlatList
          data={greetingsData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderCategory}
          numColumns={2}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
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
    alignItems: 'center',
  },
  listContainer: {
    backgroundColor: '#0054B3',
    paddingHorizontal: 10,
    // paddingVertical: 10,
    paddingBottom: 100,
    borderRadius: 17,
  },
  categoryCard: {
    height: 180,
    width: 170,
    marginHorizontal: 6,
    borderRadius: 20,
    overflow: 'hidden', 
  },
  categoryImage: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
  },
  imageStyle: {
    borderRadius: 20, 
    resizeMode: 'contain', 
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', 
    padding: 5,
    borderRadius: 10,
  },
  headerImage: {
    resizeMode: 'cover',
    marginTop: -40,
    marginVertical: 20,
},
});

export default HomeScreen;