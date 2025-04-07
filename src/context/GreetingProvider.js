import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const GreetingContext = createContext(); 

const GreetingProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [greetings, setGreetings] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedFavorites = await AsyncStorage.getItem('favorites');
        const storedGreetings = await AsyncStorage.getItem('greetings');
        const storedEvents = await AsyncStorage.getItem('events');

        if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
        if (storedGreetings) setGreetings(JSON.parse(storedGreetings));
        if (storedEvents) setEvents(JSON.parse(storedEvents));
      } catch (error) {
        console.error('Error loading data from AsyncStorage:', error);
      }
    };

    loadData();
  }, []);

  const saveFavoritesToStorage = async (updatedFavorites) => {
    setFavorites(updatedFavorites); 
    try {
      await AsyncStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  };

  const addToFavorites = async (greeting) => {
    if (!favorites.some(item => item.id === greeting.id)) {
      const updated = [...favorites, greeting];
      setFavorites(updated); 
      try {
        await AsyncStorage.setItem('favorites', JSON.stringify(updated)); 
      } catch (error) {
        console.error('Error saving favorites:', error);
      }
    }
  };

  const removeFromFavorites = async (greetingId) => {
    const updated = favorites.filter(item => item.id !== greetingId);
    await saveFavoritesToStorage(updated);
  };

  const isFavorite = (greetingId) => {
    return favorites.some(item => item.id === greetingId);
  };

  const saveGreetingsToStorage = async (updatedGreetings) => {
    try {
      setGreetings(updatedGreetings);
      await AsyncStorage.setItem('greetings', JSON.stringify(updatedGreetings));
    } catch (error) {
      console.error('Error saving greetings:', error);
    }
  };

  const addGreeting = async (newGreeting) => {
    const updated = [...greetings, { ...newGreeting, id: Date.now() }];
    await saveGreetingsToStorage(updated);
  };

  const removeGreetings = async (greetingId) => {
    const updated = greetings.filter(item => item.id !== greetingId);
    await saveGreetingsToStorage(updated);
  };

  const saveEventsToStorage = async (updatedEvents) => {
    try {
      setEvents(updatedEvents);
      await AsyncStorage.setItem('events', JSON.stringify(updatedEvents));
    } catch (error) {
      console.error('Error saving events:', error);
    }
  };

  const addEvent = async (newEvent) => {
    const updated = [...events, { ...newEvent, id: Date.now() }];
    await saveEventsToStorage(updated);
  };

  const removeEvent = async (eventId) => {
    const updated = events.filter(item => item.id !== eventId);
    await saveEventsToStorage(updated);
  };

  const editEvent = async (updatedEvent) => {
    const updated = events.map(event => 
      event.id === updatedEvent.id ? updatedEvent : event
    );
    await saveEventsToStorage(updated);
  };

  return (
    <GreetingContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        greetings,
        addGreeting,
        removeGreetings,
        events,
        addEvent,
        removeEvent,
        editEvent,
      }}
    >
      {children}
    </GreetingContext.Provider>
  );
};

export default GreetingProvider;
