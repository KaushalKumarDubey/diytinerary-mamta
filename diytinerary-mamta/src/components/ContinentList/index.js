import React, {useEffect, useState} from 'react';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

import {
  Text,
  TouchableHighlight,
  View,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import {colors, defaultStyles} from '../../config/theme';
const width = Dimensions.get('window').width;

export const ContinentList = ({continent, setContinent, continentList}) => {
  const _setSelectedCountry = (continentVal, isChecked) => {
    if (isChecked) {
      setContinent([...continent, continentVal]);
    } else {
      let list = continent;
      let updatedCountry = (list || [])?.filter(val => val !== continentVal);
      setContinent(updatedCountry);
    }
  };

  return (
    <ScrollView>
      {continentList?.map(item => {
        return (
          <BouncyCheckbox
            onPress={isCheck => {
              _setSelectedCountry(item, isCheck);
            }}
            text={item}
            textStyle={styles.textLabel}
            style={{marginVertical: 10}}
          />
        );
      })}
    </ScrollView>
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
