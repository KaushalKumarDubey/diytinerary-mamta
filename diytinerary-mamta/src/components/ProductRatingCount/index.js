import React from 'react';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

import {
  Text,
  TouchableHighlight,
  View,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from 'react-native';

import {colors, defaultStyles} from '../../config/theme';
const width = Dimensions.get('window').width;

export const ProductRatingCount = ({setSelectedRating}) => {
  return (
    <View>
      <BouncyCheckbox
        onPress={isChecked => {
          isChecked ? setSelectedRating('1') : setSelectedRating('');
        }}
        text="1"
        textStyle={styles.textLabel}
        style={{marginVertical: 10}}
      />
      <BouncyCheckbox
        onPress={isChecked => {
          isChecked ? setSelectedRating('2') : setSelectedRating('');
        }}
        text="2"
        textStyle={styles.textLabel}
        style={{marginVertical: 10}}
      />
      <BouncyCheckbox
        onPress={isChecked => {
          isChecked ? setSelectedRating('3') : setSelectedRating('');
        }}
        text="3"
        textStyle={styles.textLabel}
        style={{marginVertical: 10}}
      />
       <BouncyCheckbox
        onPress={isChecked => {
          isChecked ? setSelectedRating('4') : setSelectedRating('');
        }}
        text="4"
        textStyle={styles.textLabel}
        style={{marginVertical: 10}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  btnWrap: {
    height: 54,
    width: 216,
    borderColor: colors.btnBorder,
    borderWidth: 1,
    backgroundColor: colors.btnColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textLabel: {
    textDecorationLine: 'none',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
