import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  ImageBackground,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { GreetingContext } from '../context/GreetingProvider';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GreetingCard from '../components/GreetingCard';
import Clipboard from '@react-native-clipboard/clipboard';

const GreetingsScreen = () => {
  const fonts = useFont();
  const navigation = useNavigation();
  const { isFavorite, addToFavorites, favorites, greetings, removeFromFavorites, removeGreetings } = useContext(GreetingContext);
  console.log(favorites.length)

  const [activeTab, setActiveTab] = useState('custom');

  const renderFavoriteItem = ({ item }) => (
    <GreetingCard
      text={item.text}
      isCustom={false}
      onCardPress={() => navigation.navigate('Congratulation', { 
        category: item, 
        title: 'Favorite'
      })}
      buttons={[
        {
          icon: require('../../assets/favoriteTrue.png'), 
          onPress: () => removeFromFavorites(item.id) 
        },
        {
          icon: require('../../assets/copy.png'),
          onPress: () => Clipboard.setString(item.text)
        }
      ]}
    />
  );

  const renderCustomGreetingItem = ({ item }) => {
    const isItemFavorite = isFavorite(item.id);
  
    const handleFavoriteToggle = () => {
      if (isItemFavorite) {
        removeFromFavorites(item.id);
      } else {
        addToFavorites(item);
      }
    };
  
    return (
      <GreetingCard
        text={item.text}
        isCustom={true}
        onDelete={() => removeGreetings(item.id)}
        onCardPress={() => navigation.navigate('Congratulation', { 
          category: item, 
          title: 'My Congratulations' 
        })}
        buttons={[
          {
            icon: isItemFavorite 
              ? require('../../assets/favoriteTrue.png') 
              : require('../../assets/favorite.png'),
            onPress: handleFavoriteToggle
          },
          {
            icon: require('../../assets/copy.png'),
            onPress: () => Clipboard.setString(item.text)
          }
        ]}
      />
    );
  };

  const renderEmptyState = (type) => (
    <View style={styles.emptyContainer}>
      {type === 'favorites' ?
        <Image
        source={require('../../assets/empty2.png')} 
        style={styles.emptyImage}
      />
      :
        <Image
        source={require('../../assets/empty.png')} 
        style={styles.emptyImage}
      />
      }
    </View>
  );

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={styles.background}>
      <SafeAreaView style={styles.container}>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'custom' && styles.activeTabButton,
            ]}
            onPress={() => setActiveTab('custom')}
          >
            <Text
              style={[
                styles.tabText,
                { fontFamily: fonts.bold },
                activeTab === 'custom' && styles.activeTabText,
              ]}
            >
               Own greetings
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'favorites' && styles.activeTabButton,
            ]}
            onPress={() => setActiveTab('favorites')}
          >
            <Text
              style={[
                styles.tabText,
                { fontFamily: fonts.bold },
                activeTab === 'favorites' && styles.activeTabText,
              ]}
            >
              Favorite
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'favorites' ? (
          favorites.length === 0 ? (
            renderEmptyState('favorites')
          ) : (
            <FlatList
              data={favorites}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderFavoriteItem}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
            />
          )
        ) : greetings.length === 0 ? (
          renderEmptyState('custom')
        ) : (
          <>
            <FlatList
              data={greetings}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderCustomGreetingItem}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
            />
          </>
        )}
         {activeTab === 'custom' && (
          <TouchableOpacity
           style={styles.addButton}
             onPress={() => navigation.navigate('AddGreeting')}
           >
             <Image
               source={require('../../assets/plus.png')}
               style={styles.addIcon}
             />
           </TouchableOpacity>
           )}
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
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
    backgroundColor: '#0054B3',
    borderRadius: 10,
    padding: 4,
    marginHorizontal: 20,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTabButton: {
    backgroundColor: '#D40568',
  },
  tabText: {
    fontSize: 13,
    color: '#FFFFFF',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    gap: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  emptyImage: {
    resizeMode: 'contain',
    marginBottom: 20,
  },
  addButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    padding: 15,
  },
  addIcon: {
    resizeMode: 'contain',
  },
});

export default GreetingsScreen;