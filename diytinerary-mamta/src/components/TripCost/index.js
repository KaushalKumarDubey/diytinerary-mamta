import React from 'react';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

import {View, StyleSheet} from 'react-native';

export const TripCost = ({setSeleectedTripCost, budget, selectedList}) => {
  const _setSelectedTripCost = (val, isChecked) => {
    if (isChecked) {
      setSeleectedTripCost([...selectedList, val]);
    } else {
      let list = selectedList;
      let updatedList = (list || [])?.filter(item => item !== val);
      setSeleectedTripCost(updatedList);
    }
  };
  return (
    <View style={{flexShrink: 1}}>
      {budget
        ?.filter(function (item) {
          return item != null;
        })
        ?.map(item => {
          return (
            <BouncyCheckbox
              onPress={isChecked => {
                _setSelectedTripCost(item, isChecked);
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
    flexShrink: 1,
  },
});
