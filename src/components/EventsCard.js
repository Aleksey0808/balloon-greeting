import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';

const { width } = Dimensions.get('window');

const EventsCard = ({
  title,
  text,
  date, 
  onDelete,
}) => {
  const fonts = useFont();
  const formattedDate = new Date(date).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <View style={styles.categoryCard} onPress={onDelete}>
      <View style={styles.contentWrapper}>
        <View style={styles.textContainer}>
        <Text
            style={[styles.categoryTitle, { fontFamily: fonts.regular }]}
          >
            {title}
          </Text>
          <Text
            numberOfLines={2}
            ellipsizeMode="tail"
            style={[styles.categoryTitle, { fontFamily: fonts.regular }]}
          >
            {text}
          </Text>
          <TouchableOpacity onPress={onDelete}>
            <Image
              source={require('../../assets/remove.png')}
            />
          </TouchableOpacity>
        </View>
          <View style={styles.dateContainer}>
          <Image
            source={require('../../assets/events.png')}
            style={styles.topImage}
          />
            <Text
                style={[styles.dateText, { fontFamily: fonts.regular }]}
              >
              On {formattedDate}
            </Text>
          </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  categoryCard: {
    flex: 1,
    width: width - 40,
    padding: 15,
    backgroundColor: '#0054B3',
    borderRadius: 17,
    justifyContent: 'space-between',
    gap: 10,
  },
  contentWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
    marginRight: 10,
    alignItems: 'flex-start',
    gap: 10,
  },
  dateContainer: {
    flex: 1,
    marginRight: 10,
    alignItems: 'flex-end',
    gap: 10,
  },
  categoryTitle: {
    fontSize: 16,
    color: '#fff',
    flexShrink: 1,
  },
  dateText: {
    fontSize: 14,
    color: '#fff',
  },
  topImage: {
    resizeMode: 'contain',
  },
});

export default EventsCard;