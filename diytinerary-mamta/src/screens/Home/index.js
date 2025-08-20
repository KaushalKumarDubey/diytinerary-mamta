import React, {useState, useEffect} from 'react';
import {SelectList} from 'react-native-dropdown-select-list';
import {useIsFocused} from '@react-navigation/native';

import {
  View,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
  Text,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {Header} from '../../components/Header';
import searchIcon from '../../assets/images/search.png';
import filterIcon from '../../assets/images/filter.png';
import styles from './styles';
import {GetItenaryList} from './api/getItenaryList';
import {useStore} from '../../hooks/useStore';
import {colors} from '../../config/theme';
import {Filters} from '../../components/Filters';
import {GetFilterOption} from './api/getFilterOption';

export const Home = ({navigation}) => {
  const [search, setSearch] = useState('');
  const {authToken, filters} = useStore();
  const [isLoading, setIsLoading] = useState(false);
  const [listData, setListData] = useState([]);
  const [resData, setResData] = useState([]);
  const [openFilter, setOpenFilter] = useState(false);
  const [selected, setSelected] = useState('');
  const [filterOptions, setFilterOptions] = useState({});

  const data = [
    {key: '1', value: 'Alphabetical: A to Z'},
    {key: '2', value: 'Alphabetical: Z to A'},
    {key: '3', value: 'Date: new to old'},
    {key: '4', value: 'Date: old to new'},
  ];

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      filters === '' ? GetItemList() : GetFilteredList(filters);
    }
  }, [isFocused]);

  const navigateDetails = item => {
    navigation.navigate('Details', {
      itenaryDetails: item,
    });
  };

  const goToLogin = () => {
    Alert.alert('', 'You have to login for accessing itinary details', [
      {
        text: 'Login',
        onPress: () => navigation.navigate('LogIn'),
      },
      {
        text: 'Cancel',
      },
    ]);
  };

  async function GetItemList() {
    setIsLoading(true);
    const {responseData} = await GetItenaryList(authToken, '');
    if (
      responseData &&
      responseData?.statusCode === 200 &&
      responseData?.data &&
      responseData?.data.length
    ) {
      setListData(responseData?.data);
      setResData(responseData?.data);
    } else {
      Alert('Error in fetching itinerary list.');
    }
    setIsLoading(false);
  }

  async function GetSortedList(params) {
    setIsLoading(true);
    const {responseData} = await GetItenaryList(authToken, params);
    if (
      responseData &&
      responseData?.statusCode === 200 &&
      responseData?.data &&
      responseData?.data.length
    ) {
      setListData(responseData?.data);
      setResData(responseData?.data);
    } else {
      Alert('Error in fetching sorted list.');
    }
    setIsLoading(false);
  }

  async function GetFilteredList(params) {
    setIsLoading(true);
    try {
      const {responseData} = await GetItenaryList(authToken, params);
      if (
        responseData &&
        responseData?.statusCode === 200 &&
        responseData?.data &&
        responseData?.data.length
      ) {
        setListData(responseData?.data);
        setResData(responseData?.data);
      } else {
        Alert('Error in fetching filtered list.');
      }
      setIsLoading(false);
    } catch (e) {
      setIsLoading(false);
      console.log('Error', e);
    }
  }

  async function _GetFilterOptions() {
    setIsLoading(true);
    const {responseData} = await GetFilterOption();
    if (
      responseData &&
      responseData?.statusCode === 200 &&
      responseData?.data
    ) {
      setFilterOptions(responseData?.data);
    } else {
      Alert('Error in fetch filter options');
    }
    setIsLoading(false);
  }

  useEffect(() => {
    if (selected === 'Alphabetical: A to Z') {
      GetSortedList('sortBy=title&sortOrder=asc');
    } else if (selected === 'Alphabetical: Z to A') {
      GetSortedList('sortBy=title&sortOrder=desc');
    } else if (selected === 'Date: new to old') {
      GetSortedList('sortBy=published_at&sortOrder=desc');
    } else if (selected === 'Date: old to new') {
      GetSortedList('sortBy=published_at&sortOrder=asc');
    }
  }, [selected]);

  useEffect(() => {
    if (listData.length === 0 && !isLoading) {
      GetItemList();
    }
    if (Object.keys(filterOptions).length === 0 && !isLoading) {
      _GetFilterOptions();
    }
    //setAuthToken(null);
  }, []);

  const _filterList = () => {
    if (search) {
      let newList = resData.filter(item => item.title.includes(search));
      setListData(newList);
    }
  };

  useEffect(() => {
    if (search && search.split('').length > 1) {
      _filterList();
    }
  }, [search]);

  const _startSearch = val => {
    setSearch(val);
    if (val && val.split('').length > 1) {
      _filterList();
    } else {
      setListData(resData);
    }
  };

  if (isLoading) {
    return <ActivityIndicator />;
  }

  const _renderItem = ({item, index}) => {
    return (
      <View
        style={{width: '50%', alignItems: 'center', justifyContent: 'center'}}>
        <TouchableOpacity
          style={[
            styles.rowWrap,
            index % 2 === 0 ? {marginRight: 5} : {marginLeft: 5},
          ]}
          onPress={() => (authToken ? navigateDetails(item) : goToLogin())}>
          <View style={{flex: 1}}>
            <Image source={{uri: item?.image_src}} style={styles.placeImg} />
          </View>
          <View style={{height: 50, justifyContent: 'center'}}>
            <Text style={styles.placeLabel} numberOfLines={3}>
              {item.title}{' '}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const _renderSeparator = () => {
    return <View style={styles.separator} />;
  };

  return (
    <View style={styles.containerView}>
      <Header />
      <View
        style={{
          flexDirection: 'row',
          marginTop: 30,
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '90%',
        }}>
        <View style={styles.searchWrap}>
          <TextInput
            placeholder={'Search for any destination'}
            placeholderTextColor={colors.bgGray}
            value={search}
            onChangeText={_startSearch}
            style={styles.input}
          />
          <TouchableOpacity onPress={_filterList}>
            <Image source={searchIcon} style={styles.searchImg} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => setOpenFilter(true)}>
          <Image source={filterIcon} style={styles.filterImg} />
        </TouchableOpacity>
      </View>

      <View style={styles.listWrap}>
        <View
          style={{
            right: 20,
            top: 10,
            position: 'absolute',
            zIndex: 1,
            backgroundColor: '#fff',
          }}>
          <SelectList
            setSelected={val => setSelected(val)}
            data={data}
            save="value"
            placeholder={'SortBy'}
            search={false}
            maxHeight={150}
          />
        </View>
        <FlatList
          style={{marginTop: 80}}
          data={listData}
          renderItem={_renderItem}
          numColumns={2}
          ItemSeparatorComponent={_renderSeparator}
        />
      </View>
      <Filters
        modalVisible={openFilter}
        setModalVisible={setOpenFilter}
        filterOptions={filterOptions}
        GetFilteredList={GetFilteredList}
        GetItemList={GetItemList}
      />
    </View>
  );
};
