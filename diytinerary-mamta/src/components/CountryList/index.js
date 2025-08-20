import React from 'react';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

import {
  StyleSheet,
  ScrollView,
} from 'react-native';

import {colors} from '../../config/theme';

export const CountryList = ({setCountry, countryList, country}) => {
  // const [selectedList, setSelectedList] = useState([]);
  const _setSelectedCountry = (countryVal, isChecked) => {
    if (isChecked) {
      setCountry([...country, countryVal]);
    } else {
      let list = country;
      let updatedCountry = (list || [])?.filter(val => val !== countryVal);
      setCountry(updatedCountry);
    }
  };

  return (
    <ScrollView style={{marginBottom: 50}}>
      {countryList?.map((item, index) => {
        return (
          <BouncyCheckbox
            onPress={isCheck => {
              _setSelectedCountry(item, isCheck);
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
