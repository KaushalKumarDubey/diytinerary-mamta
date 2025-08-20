import React from 'react';
import {Text, TouchableHighlight, View, StyleSheet, Dimensions} from 'react-native';

import {colors, defaultStyles} from '../../config/theme';
const width = Dimensions.get('window').width;

export const DropDown = ({onPress, label, customStyle, labelStyle}) => {
  return (
    <TouchableHighlight style={[styles.btnWrap, {...customStyle}]} underlayColor={colors.btnBorder} onPress={onPress}>
      <Text style={[styles.btnLabel, {...labelStyle}]}>{label}</Text>
    </TouchableHighlight>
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
  btnLabel: {
    ...defaultStyles.textMedium,
    fontWeight: '700',
    fontSize: 18,
  },
});
