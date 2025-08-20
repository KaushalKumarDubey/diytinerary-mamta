import React from 'react';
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

export const Button = ({onPress, label, customStyle, loading, labelStyle}) => {
  return (
    <TouchableHighlight
      disabled={loading}
      style={[styles.btnWrap, {...customStyle}]}
      underlayColor={colors.btnBorder}
      onPress={onPress}>
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Text style={[styles.btnLabel, {...labelStyle}]}>{label}</Text>
      )}
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  btnWrap: {
    height: 54,
    width: '100%',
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
