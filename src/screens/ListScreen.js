import React, { useContext } from 'react';
import { 
  View, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  ImageBackground
} from 'react-native';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';
import Clipboard from '@react-native-clipboard/clipboard';
import { GreetingContext } from '../context/GreetingProvider';
import { SafeAreaView } from 'react-native-safe-area-context';
import GreetingCard from '../components/GreetingCard';

const { width } = Dimensions.get('window');

const ListScreen = ({ route, navigation }) => {
    const fonts = useFont();
    const { addToFavorites, removeFromFavorites, isFavorite } = useContext(GreetingContext);

    const renderCategory = ({ item }) => {
      const isItemFavorite = isFavorite(item.id);

      const handleCopyText = () => {
        Clipboard.setString(item.text); 
      };

      const handleFavoriteToggle = () => {
        if (isItemFavorite) {
          removeFromFavorites(item.id);
        } else {
          addToFavorites(item);
        }
      };

      const buttons = [
        {
          icon: isItemFavorite 
            ? require('../../assets/favoriteTrue.png')
            : require('../../assets/favorite.png'),
          onPress: handleFavoriteToggle
        },
        {
          icon: require('../../assets/copy.png'),
          onPress: handleCopyText
        }
      ];

      return (
        <GreetingCard
          text={item.text}
          onCardPress={() => navigation.navigate('Congratulation', { 
            category: item, 
            title: route.params.category.category 
          })}
          buttons={buttons}
        />
      );
    };

    return (
        <ImageBackground
            source={require('../../assets/bg.png')}
            style={styles.background}
        >
            <Header 
                arrow={true}
                title={route.params.category.category} 
            />
            <SafeAreaView style={styles.container}>
                <Image 
                    source={route.params.category.imageItem} 
                    style={styles.headerImage} 
                />
                <FlatList
                    data={route.params.category.greetings}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderCategory}
                    numColumns={1}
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
    headerImage: {
        resizeMode: 'cover',
        marginVertical: 20,
        marginTop: -40,
    },
    listContainer: {
        paddingVertical: 20,
        paddingHorizontal: 10,
        gap: 10,
    },
});

export default ListScreen;