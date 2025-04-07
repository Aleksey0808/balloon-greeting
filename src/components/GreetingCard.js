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

const GreetingCard = ({
  text,
  onCardPress,
  buttons = [], 
  isCustom = false, 
  onDelete, 
}) => {
  const fonts = useFont();

  return (
    <TouchableOpacity style={styles.categoryCard} onPress={onCardPress}>
      <View style={styles.contentWrapper}>
        <View style={styles.text}>
          <Text
            numberOfLines={2}
            ellipsizeMode="tail"
            style={[styles.categoryTitle, { fontFamily: fonts.regular }]}
          >
            {text}
          </Text>
        </View>
  
      </View>

      <View style={[styles.buttonWrapper, {justifyContent: isCustom && onDelete ? 'space-between' : 'flex-end'}]}>
      {isCustom && onDelete && (
          <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
            <Image
              source={require('../../assets/remove.png')}
              style={styles.deleteIcon}
            />
          </TouchableOpacity>
        )}
        <View style={styles.buttonWrapper}>
        {buttons.map((button, index) => (
          <TouchableOpacity key={index} onPress={button.onPress}>
            <Image source={button.icon} style={styles.img} />
          </TouchableOpacity>
        ))}
        </View>
        
      </View>
      
    </TouchableOpacity>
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
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  text: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    color: '#fff',
    flexShrink: 1,
  },
  deleteButton: {
    marginLeft: 10,
  },
  deleteIcon: {
    resizeMode: 'contain',
  },
  buttonWrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  img: {
    resizeMode: 'contain',
  },
});

export default GreetingCard;