import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';
import { GreetingContext } from '../context/GreetingProvider'; 

const Header = ({ like, title, arrow, greeting, save, onSave }) => { 
  const navigation = useNavigation();
  const fonts = useFont();
  const { addToFavorites, removeFromFavorites, isFavorite } = useContext(GreetingContext); 

  const isItemFavorite = greeting ? isFavorite(greeting.id) : false;

  const handleFavoriteToggle = () => {
    if (isItemFavorite) {
      removeFromFavorites(greeting.id);
    } else {
      addToFavorites(greeting);
    }
  };

  return (
    <View style={styles.container}>
      {arrow &&
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Image source={require('../../assets/header/back.png')} style={styles.favoriteIcon} />
        </TouchableOpacity>
      }
      <Text style={[styles.title, { fontFamily: fonts.bold }]}>
        {title}
      </Text>

      {like ? (
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleFavoriteToggle}
        >
          <Image
            source={
              isItemFavorite
                ? require('../../assets/header/fovoriteTrue.png')
                : require('../../assets/header/favorite.png') 
            }
            style={styles.favoriteIcon}
          />
        </TouchableOpacity>
      ) : save ? (
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={onSave}
        >
          <Image
            source={require('../../assets/header/save.png')}
            style={styles.saveIcon}
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', 
    paddingTop: 80,
    paddingBottom: 20, 
    paddingHorizontal: 20,
    backgroundColor: '#0054B3',
  },
  backButton: {
    padding: 5,
  },
  title: {
    fontSize: 20,
    color: '#FFFFFF',
    textAlign: 'center',
    flex: 1, 
  },
  favoriteButton: {
    padding: 5,
  },
  favoriteIcon: {
    height: 37,
    width: 37,
    resizeMode: 'contain',
  },
  saveIcon: {
    resizeMode: 'contain',
  },
  placeholder: {
    width: 34, 
  },
});

export default Header;