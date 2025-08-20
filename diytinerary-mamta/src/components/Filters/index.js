import React, {useEffect, useState} from 'react';
import {
  Text,
  Image,
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Linking,
  Modal,
} from 'react-native';
import logo from '../../assets/images/logo.png';
import facebook from '../../assets/images/facebook.png';
import instagram from '../../assets/images/instagram.png';
import youtube from '../../assets/images/youtube.png';
import {colors, defaultStyles} from '../../config/theme';
import {MonthList} from '../MonthList';
import {TripCost} from '../TripCost';
import {MoodList} from '../MoodList';
import {CountryList} from '../CountryList';
import {ContinentList} from '../ContinentList';
import {DaysNumber} from '../DaysNumber';
import {ProductRatingCount} from '../ProductRatingCount';
import {KidFriendly} from '../KidFriendly';
import {PriceRange} from '../PriceRange';
import {useStore} from '../../hooks/useStore';
const width = Dimensions.get('window').width;
const loadInBrowser = uri => {
  Linking.openURL(uri).catch(err => console.error("Couldn't load page", err));
};

export const Filters = ({
  filterOptions,
  modalVisible,
  setModalVisible,
  GetFilteredList,
  GetItemList,
}) => {
  const [month, setMonth] = useState([]);
  const [tripCost, setTripCost] = useState([]);
  const [mood, setMood] = useState([]);
  const [days, setDays] = useState([]);
  const [country, setCountry] = useState([]);
  const [continent, setContinent] = useState([]);
  //const [rating, setRating] = useState('');
  const [kidOption, setKidOption] = useState([]);
  const [fromPrice, setFromPrice] = useState('');
  const [toPrice, setToPrice] = useState('');
  const [filterOption, setFilterOption] = useState(0);
  const {setFilters} = useStore();

  const clearFilters = () => {
    setMonth([]);
    setTripCost([]);
    setMood([]);
    setDays([]);
    setKidOption([]);
    setFilters('');
    GetItemList();
    setModalVisible(false);
  };

  const getParamList = () => {
    let queryParam = '';
    if (month && month.length > 0) {
      let monthVal = '';
      month.map(item => {
        monthVal = monthVal === '' ? item : monthVal + ',' + item;
      });
      queryParam += 'best_time_to_visit=' + monthVal;
    }
    if (tripCost && tripCost.length > 0) {
      if (queryParam !== '') {
        queryParam += '&';
      }
      let selectVal = '';
      tripCost.map(item => {
        selectVal = selectVal === '' ? item : selectVal + '_' + item;
      });
      queryParam += 'budget=' + selectVal;
    }
    if (mood && mood.length > 0) {
      if (queryParam !== '') {
        queryParam += '&';
      }
      let selectVal = '';
      mood.map(item => {
        selectVal = selectVal === '' ? item : selectVal + ',' + item;
      });
      queryParam += 'mood=' + selectVal;
    }
    if (days && days.length > 0) {
      if (queryParam !== '') {
        queryParam += '&';
      }
      let selectVal = '';
      days.map(item => {
        selectVal = selectVal === '' ? item : selectVal + ',' + item;
      });
      queryParam += 'no_of_days=' + selectVal;
    }
    if (kidOption && kidOption.length > 0) {
      if (queryParam !== '') {
        queryParam += '&';
      }
      let selectVal = '';
      kidOption.map(item => {
        selectVal = selectVal === '' ? item : selectVal + ',' + item;
      });
      queryParam += 'kid_friendly=' + selectVal;
    }
    if (country && country.length > 0) {
      if (queryParam !== '') {
        queryParam += '&';
      }
      let selectVal = '';
      country.map(item => {
        selectVal = selectVal === '' ? item : selectVal + ',' + item;
      });
      queryParam += 'country=' + selectVal;
    }
    if (continent && continent.length > 0) {
      if (queryParam !== '') {
        queryParam += '&';
      }
      let selectVal = '';
      continent.map(item => {
        selectVal = selectVal === '' ? item : selectVal + ',' + item;
      });
      queryParam += 'continent=' + selectVal;
    }
    return queryParam;
  };

  const applyFilter = () => {
    const params = getParamList();
    setFilters(params);
    GetFilteredList(params);
    setModalVisible(false);
  };

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}>
      <View style={styles.container}>
        <View style={styles.labelWrap}>
          <Text style={styles.filterLabel} onPress={applyFilter}>
            Apply
          </Text>
          <Text style={styles.clearBtn} onPress={clearFilters}>
            Clear All
          </Text>
        </View>
        <View style={{flexDirection: 'row'}}>
          <View>
            <Text
              style={
                filterOption === 0
                  ? styles.filterNameSelected
                  : styles.filterName
              }
              onPress={() => setFilterOption(0)}>
              Best time to visit
            </Text>
            <Text
              style={
                filterOption === 1
                  ? styles.filterNameSelected
                  : styles.filterName
              }
              onPress={() => setFilterOption(1)}>
              {`Trip cost for two \n (Without flights)`}
            </Text>
            <Text
              style={
                filterOption === 2
                  ? styles.filterNameSelected
                  : styles.filterName
              }
              onPress={() => setFilterOption(2)}>
              Mood
            </Text>
            <Text
              style={
                filterOption === 3
                  ? styles.filterNameSelected
                  : styles.filterName
              }
              onPress={() => setFilterOption(3)}>
              No. of days
            </Text>
            {/* <Text
              style={
                filterOption === 4
                  ? styles.filterNameSelected
                  : styles.filterName
              }
              onPress={() => setFilterOption(4)}>
              Product rating count
            </Text> */}
            <Text
              style={
                filterOption === 5
                  ? styles.filterNameSelected
                  : styles.filterName
              }
              onPress={() => setFilterOption(5)}>
              Kid friendly
            </Text>
            <Text
              style={
                filterOption === 6
                  ? styles.filterNameSelected
                  : styles.filterName
              }
              onPress={() => setFilterOption(6)}>
              Country
            </Text>
            <Text
              style={
                filterOption === 7
                  ? styles.filterNameSelected
                  : styles.filterName
              }
              onPress={() => setFilterOption(7)}>
              Continent
            </Text>
          </View>
          <View style={styles.divider} />
          {filterOption === 0 && (
            <MonthList
              setSelectedList={setMonth}
              selectedList={month}
              best_time_to_visit={filterOptions?.best_time_to_visit}
            />
          )}
          {filterOption === 1 && (
            <TripCost
              setSeleectedTripCost={setTripCost}
              selectedList={tripCost}
              budget={filterOptions.budget}
            />
          )}
          {filterOption === 2 && (
            <MoodList
              setSeleectedMood={setMood}
              moods={filterOptions?.moods}
              selectedList={mood}
            />
          )}
          {filterOption === 3 && (
            <DaysNumber
              setSelectedDays={setDays}
              selectedList={days}
              no_of_days={filterOptions?.no_of_days}
            />
          )}
          {/* {filterOption === 4 && (
            <ProductRatingCount setSelectedRating={setRating} />
          )} */}
          {filterOption === 5 && (
            <KidFriendly
              setSelectedKidOption={setKidOption}
              selectedList={kidOption}
              kid_friendly={filterOptions?.kid_friendly}
            />
          )}
          {filterOption === 6 && (
            <CountryList
              country={country}
              setCountry={setCountry}
              countryList={filterOptions?.country}
            />
          )}
          {filterOption === 7 && (
            <ContinentList
              continent={continent}
              setContinent={setContinent}
              continentList={filterOptions?.continent}
            />
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bgLightGray,
    padding: 15,
    width: '95%',
    height: '90%',
    marginTop: 50,
    alignSelf: 'center',
  },

  labelWrap: {
    flexDirection: 'row',
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 30,
    justifyContent: 'space-between',
  },

  filterNameSelected: {
    fontSize: 12,
    marginVertical: 10,
    fontWeight: 'bold',
  },
  filterName: {
    fontSize: 12,
    marginVertical: 10,
  },
  divider: {
    height: '100%',
    width: 1,
    backgroundColor: colors.bgGray,
    marginHorizontal: 10,
  },
  clearBtn: {
    fontWeight: 'bold',
    fontSize: 16,
    color: colors.linkColor,
  },
  filterLabel: {
    fontWeight: 'bold',
    fontSize: 16,
    color: colors.linkColor,
  },
});
