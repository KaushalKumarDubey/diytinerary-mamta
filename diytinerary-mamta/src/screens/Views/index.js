import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {Header} from '../../components/Header';
import styles from './styles';
import {useNavigation} from '@react-navigation/native';
import {useStore} from '../../hooks/useStore';
import {GetViewList} from './api/getViewsList';

export const Views = ({route}) => {
  const navigation = useNavigation();
  const {authToken, setAuthToken} = useStore();
  const [isLoading, setLoading] = useState(true);
  const [viewedItinary, setviewedItinary] = useState([]);

  const setViewList = async () => {
    let responseData = await GetViewList(authToken);
    if (responseData && responseData?.statusCode === 403) {
      setAuthToken(null);
      navigation.navigate('LogIn');
    }
    if (responseData && responseData?.data && responseData?.data?.length > 0) {
      setviewedItinary(responseData?.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    setViewList();
  }, []);

  const _goToPdfView = async item => {
    navigation.navigate('PdfView', {
      showDownload: true,
      itinaryUrl: item?.url,
      title: item?.title,
      image: item.image_src,
    });
    // setLoading(true);
    // let responseData = await GetViews(authToken, item?.id);
    // setLoading(false);
    // if (responseData.statusCode === 200) {
    //   navigation.navigate('PdfView', {
    //     showDownload: true,
    //     itinaryUrl: responseData?.data?.url,
    //     title: item?.title,
    //     image: item.image_src,
    //   });
    // } else {
    //   Alert.alert(`${responseData.message}`);
    // }
  };

  if (isLoading) {
    return <ActivityIndicator />;
  }
  const _renderItem = ({item}) => {
    return (
      <TouchableOpacity
        style={styles.rowWrap}
        onPress={() => _goToPdfView(item)}>
        <Image source={{uri: item.image_src}} style={styles.placeImg} />
        <View style={{width: '80%'}}>
          <Text style={styles.placeLabel} numberOfLines={2}>
            {item.title}{' '}
          </Text>
          <Text style={styles.viewLink}>View Itinerary</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const _renderSeparator = () => {
    return <View style={styles.separator} />;
  };

  return (
    <View style={styles.containerView}>
      <Header isBack={true} />
      <FlatList
        data={viewedItinary}
        renderItem={_renderItem}
        ItemSeparatorComponent={_renderSeparator}
      />
    </View>
  );
};
