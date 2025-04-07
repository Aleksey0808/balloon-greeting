import React, { useState, useContext } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
  Image
} from 'react-native';
import { useFont } from '../context/FontContext';
import Header from '../components/Header'; 
import CustomDateTimePicker from '../components/CustomDateTimePicker'; 
import { GreetingContext } from '../context/GreetingProvider';
import { SafeAreaView } from 'react-native-safe-area-context';

const AddEventScreen = ({ navigation }) => {
  const fonts = useFont();
  const { events, addEvent } = useContext(GreetingContext);
  const [date, setDate] = useState(new Date());
  const [eventName, setEventName] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    addEvent({
      title: eventName,
      date: selectedDate,
      text: notes
    })
    navigation.goBack();
  };

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={styles.background}>
      <Header 
          arrow={true}
          title={'Add events'} 
        />
    <SafeAreaView style={styles.container}>
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { fontFamily: fonts.regular }]}
            value={eventName}
            onChangeText={setEventName}
            placeholder="Event Name"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputContainer}>
          <CustomDateTimePicker
            mode="date"
            initialDate={date}
            onDateSelected={(selectedDate) => setSelectedDate(selectedDate)} />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.notesInput, { fontFamily: fonts.regular }]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Notes"
            placeholderTextColor="#999"
            multiline
            numberOfLines={6}
          />
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
            >
          <Image
            source={require('../../assets/saveEvents.png')}
            style={styles.addIcon}
        />
      </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  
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
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 0,
  },
  inputContainer: {
    marginBottom: 20,
    width: '100%',
  },
  input: {
    backgroundColor: '#0054B3',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    color: '#fff',
    width: '100%',
  },
  notesInput: {
    backgroundColor: '#0054B3',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    color: '#fff',
    height: 120,
    textAlignVertical: 'top',
    width: '100%',
  },
  saveButton: {
    alignSelf: 'center',
    marginTop: 'auto',
    marginBottom: 80,
  },
  addIcon: {
    resizeMode: 'contain',
  },
});

export default AddEventScreen;