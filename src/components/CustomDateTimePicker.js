import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image
} from 'react-native';
import RNModal from 'react-native-modal';
import moment from 'moment';
import { useFont } from '../context/FontContext';

const CustomDateTimePicker = ({ mode, initialDate = new Date(), onDateSelected }) => {
  const fonts = useFont();
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedDay, setSelectedDay] = useState(moment(initialDate).date());
  const [selectedMonth, setSelectedMonth] = useState(moment(initialDate).month() + 1);
  const [selectedYear, setSelectedYear] = useState(moment(initialDate).year());
  const [selectedHour, setSelectedHour] = useState(moment(initialDate).hour());
  const [selectedMinute, setSelectedMinute] = useState(moment(initialDate).minute());

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleConfirm = useCallback(() => {
    const newDate = moment(initialDate);
    if (mode === 'date') {
      newDate.set({
        year: selectedYear,
        month: selectedMonth - 1,
        date: selectedDay,
      });
    } else if (mode === 'time') {
      newDate.set({
        hour: selectedHour,
        minute: selectedMinute,
      });
    }
    onDateSelected(newDate.toDate());
    setModalVisible(false);
  }, [mode, selectedDay, selectedMonth, selectedYear, selectedHour, selectedMinute, onDateSelected]);

  const renderDays = () => {
    const daysInMonth = moment(`${selectedYear}-${selectedMonth}`, 'YYYY-MM').daysInMonth();
    return Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const isSelected = selectedDay === day;
      return (
        <TouchableOpacity
          key={day}
          onPress={() => setSelectedDay(day)}
          style={[styles.item, isSelected && styles.itemSelected]}
        >
          <Text
            style={[styles.text, isSelected && styles.textSelected, { fontFamily: fonts.regular }]}
          >
            {day}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  const renderMonths = () => {
    return moment.monthsShort().map((month, index) => {
      const monthNum = index + 1;
      const isSelected = selectedMonth === monthNum;
      return (
        <TouchableOpacity
          key={monthNum}
          onPress={() => setSelectedMonth(monthNum)}
          style={[styles.item, isSelected && styles.itemSelected]}
        >
          <Text
            style={[styles.text, isSelected && styles.textSelected, { fontFamily: fonts.regular }]}
          >
            {month}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  const renderYears = () => {
    const currentYear = moment().year();
    const years = Array.from({ length: 20 }, (_, i) => currentYear - 10 + i); 
    return years.map((year) => {
      const isSelected = selectedYear === year;
      return (
        <TouchableOpacity
          key={year}
          onPress={() => setSelectedYear(year)}
          style={[styles.item, isSelected && styles.itemSelected]}
        >
          <Text
            style={[styles.text, isSelected && styles.textSelected, { fontFamily: fonts.regular }]}
          >
            {year}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  const renderHours = () => {
    return Array.from({ length: 24 }, (_, i) => {
      const hour = i;
      const isSelected = selectedHour === hour;
      return (
        <TouchableOpacity
          key={hour}
          onPress={() => setSelectedHour(hour)}
          style={[styles.item, isSelected && styles.itemSelected]}
        >
          <Text
            style={[styles.text, isSelected && styles.textSelected, { fontFamily: fonts.regular }]}
          >
            {hour.toString().padStart(2, '0')}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  const renderMinutes = () => {
    return Array.from({ length: 60 }, (_, i) => {
      const minute = i;
      const isSelected = selectedMinute === minute;
      return (
        <TouchableOpacity
          key={minute}
          onPress={() => setSelectedMinute(minute)}
          style={[styles.item, isSelected && styles.itemSelected]}
        >
          <Text
            style={[styles.text, isSelected && styles.textSelected, { fontFamily: fonts.regular }]}
          >
            {minute.toString().padStart(2, '0')}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={toggleModal} style={styles.dateButton}>
        <Text style={[styles.dateButtonText, { fontFamily: fonts.regular }]}>
          {mode === 'date'
            ? moment(initialDate).format('MMM D, YYYY')
            : moment(initialDate).format('HH:mm')}
        </Text>
        <Image source={require('../../assets/date.png')} />
      </TouchableOpacity>

      <RNModal isVisible={isModalVisible} onBackdropPress={toggleModal}>
        <View style={styles.modalContent}>
          <Text style={[styles.modalTitle, { fontFamily: fonts.bold }]}>
            Select {mode === 'date' ? 'Date' : 'Time'}
          </Text>
          <View style={styles.pickerRow}>
            {mode === 'date' ? (
              <>
                <ScrollView style={styles.scrollPicker}>
                  {renderDays()}
                </ScrollView>
                <ScrollView style={styles.scrollPicker}>
                  {renderMonths()}
                </ScrollView>
                <ScrollView style={styles.scrollPicker}>
                  {renderYears()}
                </ScrollView>
              </>
            ) : (
              <>
                <ScrollView style={styles.scrollPicker}>
                  {renderHours()}
                </ScrollView>
                <ScrollView style={styles.scrollPicker}>
                  {renderMinutes()}
                </ScrollView>
              </>
            )}
          </View>
          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
            <Text style={[styles.confirmText, { fontFamily: fonts.bold }]}>
              Confirm
            </Text>
          </TouchableOpacity>
        </View>
      </RNModal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#0054B3',
    padding: 12,
    borderRadius: 17,
  },
  dateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  modalContent: {
    backgroundColor: '#1A2339',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 20,
  },
  pickerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  scrollPicker: {
    width: 120,
    height: 150,
  },
  item: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  itemSelected: {
    backgroundColor: '#0756C5',
    borderRadius: 8,
  },
  textSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  confirmButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#0756C5',
    borderRadius: 20,
    width: '50%',
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});

export default CustomDateTimePicker;