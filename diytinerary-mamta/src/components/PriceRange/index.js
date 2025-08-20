import React from 'react';
import {FloatingLabelInput} from 'react-native-floating-label-input';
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

export const PriceRange = ({setFromPrice, fromPrice, toPrice, setToPrice}) => {
  return (
    <View style={{marginTop: 20}}>
      <View style={styles.inputWrap}>
        <Text style={styles.rsLabel}>₹</Text>
        <FloatingLabelInput
          label={'From'}
          value={fromPrice}
          keyboardType={'numeric'}
          labelStyles={{color: '#828282'}}
          customLabelStyles={styles.labelStyle}
          inputStyles={styles.inputStyle}
          containerStyles={styles.containerStyle}
          onChangeText={setFromPrice}
        />
      </View>
      <View style={styles.inputWrap}>
        <Text style={styles.rsLabel}>₹</Text>
        <FloatingLabelInput
          label={'To'}
          value={toPrice}
          keyboardType={'numeric'}
          labelStyles={{color: '#828282'}}
          customLabelStyles={styles.labelStyle}
          inputStyles={styles.inputStyle}
          containerStyles={styles.containerStyle}
          onChangeText={setToPrice}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  rsLabel: {
    fontSize: 18,
    marginTop: 10,
    marginRight: 5,
  },
  labelStyle: {
    fontSizeFocused: 15,
    ...defaultStyles.textMedium,
    colorFocused: colors.inputColor,
    colorBlurred: colors.inputColor,
  },
  inputWrap: {
    height: 80,
    width: 200,
    flexDirection: 'row',
  },
  containerStyle: {
    borderBottomWidth: 1,
    height: 40,
    backgroundColor: colors.bgColor,
    borderColor: colors.borderColor,
  },
  inputStyle: {
    paddingVertical: 10,
    fontSize: 15,
    color: colors.inputColor,
    placeholderColor: colors.inputColor,
    ...defaultStyles.textBold,
  },
});
