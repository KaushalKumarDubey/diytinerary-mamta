import React from 'react';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

import {StyleSheet, ScrollView} from 'react-native';

export const MoodList = ({setSeleectedMood, selectedList, moods}) => {
  const _setSelectedMood = (val, isChecked) => {
    if (isChecked) {
      setSeleectedMood([...selectedList, val]);
    } else {
      let list = selectedList;
      let updatedList = (list || [])?.filter(item => item !== val);
      setSeleectedMood(updatedList);
    }
  };

  return (
    <ScrollView style={{marginBottom: 50}}>
      {moods?.map((item, index) => {
        return (
          <BouncyCheckbox
            onPress={isChecked => {
              _setSelectedMood(item, isChecked);
            }}
            text={item}
            textStyle={styles.textLabel}
            style={{marginVertical: 10}}
            key={index}
          />
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  textLabel: {
    textDecorationLine: 'none',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
