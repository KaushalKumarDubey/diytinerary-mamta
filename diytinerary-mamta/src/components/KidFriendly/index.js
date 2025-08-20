import React from 'react';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

import {View, StyleSheet} from 'react-native';

export const KidFriendly = ({
  setSelectedKidOption,
  selectedList,
  kid_friendly,
}) => {
  const _setSelectedKidOption = (val, isChecked) => {
    if (isChecked) {
      setSelectedKidOption([...selectedList, val]);
    } else {
      let list = selectedList;
      let updatedList = (list || [])?.filter(item => item !== val);
      setSelectedKidOption(updatedList);
    }
  };
  return (
    <View>
      {kid_friendly
        ?.filter(function (item) {
          return item == 'Yes' || item == 'No';
        })
        .map((item, index) => {
          return (
            <BouncyCheckbox
              onPress={isChecked => {
                _setSelectedKidOption(item, isChecked);
              }}
              text={item}
              textStyle={styles.textLabel}
              style={{marginVertical: 10}}
              key={index}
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
