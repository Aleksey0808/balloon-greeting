import React, { useContext } from 'react';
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
import EventsCard from '../components/EventsCard'; 

const EventsScreen = () => {
  const fonts = useFont();
  const navigation = useNavigation();
  const { events, removeEvent } = useContext(GreetingContext);



  const renderEventItem = ({ item }) => (
    <EventsCard
      title={item.title} 
      text={item.text}  
      date={item.date}  
      onDelete={() => removeEvent(item.id)} 
  />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require('../../assets/empty3.png')} 
        style={styles.emptyImage}
      />
    </View>
  );

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={styles.background}>
      <SafeAreaView style={styles.container}>
        {events.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={events}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderEventItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        )}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddEvent')} 
        >
          <Image
            source={require('../../assets/plus.png')}
            style={styles.addIcon}
          />
        </TouchableOpacity>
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
    marginVertical: 40,
    paddingHorizontal: 20,
    paddingBottom: 100,
    gap: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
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

export default EventsScreen;