import React from 'react';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

import {View, StyleSheet} from 'react-native';

export const DaysNumber = ({setSelectedDays, selectedList, no_of_days}) => {
  const _setSelectedDays = (val, isChecked) => {
    if (isChecked) {
      setSelectedDays([...selectedList, val]);
    } else {
      let list = selectedList;
      let updatedList = (list || [])?.filter(item => item !== val);
      setSelectedDays(updatedList);
    }
  };
  return (
    <View>
      {no_of_days
        ?.filter(function (item) {
          return item != null;
        })
        ?.map(item => {
          return (
            <BouncyCheckbox
              onPress={isChecked => {
                _setSelectedDays(item, isChecked);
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
  textLabel: {
    textDecorationLine: 'none',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
