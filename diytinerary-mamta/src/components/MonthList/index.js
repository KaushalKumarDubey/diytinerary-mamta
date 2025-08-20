import React, {useEffect, useState} from 'react';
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

export const MonthList = ({
  setSeleectedMonth,
  selectedList,
  setSelectedList,
  best_time_to_visit,
}) => {
  // const [selectedList, setSelectedList] = useState([]);

  const _setSelectedMonth = (monthVal, isChecked) => {
    if (isChecked) {
      setSelectedList([...selectedList, monthVal]);
    } else {
      let list = selectedList;
      let updatedMonths = (list || [])?.filter(val => val !== monthVal);
      setSelectedList(updatedMonths);
    }
  };

  return (
    <View>
      {best_time_to_visit?.map(item => {
        return (
          <BouncyCheckbox
            onPress={isCheck => {
              _setSelectedMonth(item, isCheck);
            }}
            text={item}
            textStyle={styles.textLabel}
            style={{marginVertical: 10}}
          />
        );
      })}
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
