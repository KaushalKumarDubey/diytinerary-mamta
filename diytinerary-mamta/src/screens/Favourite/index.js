import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  NativeModules,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {Header} from '../../components/Header';
import styles from './styles';
import {useStore} from '../../hooks/useStore';
import FileViewer from 'react-native-file-viewer';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {GetFavourite} from './api/getFavourite';
import {GetViews} from '../productDetails/api/getViews';
import selectheart from '../../assets/images/selectedHeart.png';
import {UnmarkFav} from '../productDetails/api/markFav';
export const Favourite = () => {
  const navigation = useNavigation();
  const {setAuthToken} = useStore();
  const [isLoading, setIsLoading] = useState(false);
  const [itenaryList, setItenaryList] = useState([]);
  const {authToken} = useStore();

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused && !authToken) {
      Alert.alert('', 'You have to login for accessing this feature', [
        {
          text: 'Login',
          onPress: () => navigation.navigate('LogIn'),
        },
        {
          text: 'Cancel',
        },
      ]);
    }
  }, [isFocused]);

  useEffect(() => {
    isFocused && getItemList();
  }, [isFocused]);

  const getItemList = async () => {
    setIsLoading(true);
    const responseData = await GetFavourite(authToken);
    if (
      responseData &&
      responseData?.statusCode === 200
    ) {
      setItenaryList(responseData.data);
    } else {
      Alert('Error in fetching itinerary list.');
    }
    setIsLoading(false);
  };

  const _goToPdfView = (item, url) => {
    navigation.navigate('PdfView', {
      showDownload: false,
      itinaryUrl: url,
      title: item?.title,
      image: item?.image_src,
    });
  };

  const _viewDetail = async item => {
    setIsLoading(true);
    let responseData = await GetViews(authToken, item?.id);
    setIsLoading(false);
    if (responseData.statusCode === 200) {
      _goToPdfView(item, responseData?.data?.url);
    } else if (responseData.statusCode === 401) {
      setAuthToken(null);
      navigation.navigate('LogIn');
    } else {
      Alert.alert(`${responseData.message}`);
    }
  };
  const _unFav = async item => {
    setIsLoading(true);
    const responseData = await UnmarkFav(authToken, item?.id);
    setIsLoading(false);
    if (responseData.statusCode === 200) {
      getItemList();
    }
  };

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No items to display</Text>
    </View>
  );

  const _renderItem = ({item}) => {
    return (
      <View style={styles.containerView}>
        <TouchableOpacity
          style={styles.rowWrap}
          onPress={() => _viewDetail(item)}>
          <View style={{flexDirection: 'row', flex: 1}}>
            <Image
              source={{uri: item.image_src}}
              style={{width: 60, height: 60}}
            />
            <Text style={styles.placeLabel}>{item.title}</Text>
          </View>

          <TouchableOpacity
            style={{paddingTop: 5, paddingRight: 5}}
            onPress={() => _unFav(item)}>
            {isLoading ? (
              <ActivityIndicator />
            ) : (
              <Image
                source={selectheart}
                style={{width: 20, height: 20}}
                resizeMode="contain"
              />
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
    );
  };

  const _renderSeparator = () => {
    return <View style={styles.seprator} />;
  };

  return (
    <View style={styles.containerView}>
      <Header />
      <View style={styles.listWrap}>
        {isLoading ? (
          <ActivityIndicator />
        ) : (
          <FlatList
            data={itenaryList}
            renderItem={_renderItem}
            ItemSeparatorComponent={_renderSeparator}
            ListEmptyComponent={ListEmptyComponent}
          />
        )}
      </View>
    </View>
  );
};
