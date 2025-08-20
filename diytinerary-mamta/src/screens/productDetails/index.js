import React, {useState, useEffect} from 'react';
import {
  View,
  Alert,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Linking
} from 'react-native';
// import {TouchableOpacity} from 'react-native-gesture-handler';
const width = Dimensions.get('window').width;
import heart from '../../assets/images/heart.png';
import selectheart from '../../assets/images/selectedHeart.png';
import downArrow from '../../assets/images/cater.png';
import {Header} from '../../components/Header';
import {Button} from '../../components/Button';
import {Footer} from '../../components/Footer';
import styles from './styles';
import {useNavigation} from '@react-navigation/native';
import RenderHtml from 'react-native-render-html';
import RNFS from 'react-native-fs';
import {useStore} from '../../hooks/useStore';
import {GetViews, GetItenaryFromShopify} from './api/getViews';
import {GetDownload} from './api/getDownload';
import {GetBalance} from './api/getBalance';
import {MarkFav, UnmarkFav} from './api/markFav';
import {GetItenaryList} from '../Home/api/getItenaryList';
import { GetUserDetails } from '../UserDetails/api/getUserDetails';
import { logOut } from '../Profile/api/logout';

export const ProductDetailsScreen = ({route}) => {
  const [openDesc, setOpenDescription] = useState(0);
  const {authToken, itenaryList, setItenaryList, setAuthToken} = useStore();
  const [isLoading, setLoading] = useState(false);
  const [viewLoading, setViewLoading] = useState(false);
  const [shopifyData, setShopifyData] = useState(null);
  const [balance, setBalance] = useState(null);
  const navigation = useNavigation();
  let itenaryDetails = route?.params?.itenaryDetails;
  const [isFav, setFav] = useState(itenaryDetails?.isFavourite);

  const source = {
    html: `${itenaryDetails?.description}`,
  };

  const _viewDetail = async () => {
    setViewLoading(true);
    let responseData = await GetViews(authToken, itenaryDetails?.id);
    setViewLoading(false);
    if (responseData.statusCode === 200) {
      navigation.navigate('PdfView', {
        showDownload: true,
        itinaryUrl: responseData?.data?.url,
        title: itenaryDetails?.title,
        image: itenaryDetails.image_src,
        balance: balance,
      });
    } else if (responseData.statusCode === 401) {
      setAuthToken(null);
      navigation.navigate('LogIn');
    } else {
      Alert.alert(`${responseData.message}`);
    }
  };

  const _markFav = async () => {
    setLoading(true);
    const responseData = await MarkFav(authToken, itenaryDetails?.id);
    setLoading(false);
    if (responseData.statusCode === 200) {
      setFav(true);
    }
  };

  const _unmarkFav = async () => {
    setLoading(true);
    const responseData = await UnmarkFav(authToken, itenaryDetails?.id);
    setLoading(false);
    if (responseData.statusCode === 200) {
      setFav(false);
    }
  };

  const _openDescription = val => {
    if (val === openDesc) {
      setOpenDescription(0);
    } else {
      setOpenDescription(val);
    }
  };

  const getPdfName = itiUrl => {
    return itiUrl.split('/').pop();
  };

  // const _download = async () => {
  //   setLoading(true);
  //   let responseData = await GetDownload(authToken, itenaryDetails?.id);
  //   if (responseData?.statusCode === 200) {
  //     if (responseData?.data?.url) {
  //       downloadFile(responseData?.data?.url);
  //     } else if (responseData.statusCode === 401) {
  //       setAuthToken(null);
  //       navigation.navigate('LogIn');
  //     } else {
  //       Alert.alert('Itinerary not availble for download');
  //       setLoading(false);
  //     }
  //   } else {
  //     Alert.alert(`${responseData.message}`);
  //     setLoading(false);
  //   }
  // };

  // const downloadFile = fileUrl => {
  //   try {
  //     RNFS.downloadFile({
  //       fromUrl: fileUrl,
  //       toFile: `${RNFS.DocumentDirectoryPath}/${getPdfName(fileUrl)}`,
  //     }).promise.then(r => {
  //       let path = `${RNFS.DocumentDirectoryPath}/${getPdfName(fileUrl)}`;
  //       setLoading(false);
  //       let downloadItenary = {
  //         title: itenaryDetails?.title,
  //         image: itenaryDetails?.image_src,
  //         filePath: path,
  //         id: itenaryDetails?.id,
  //       };
  //       let isAlready = itenaryList.find(
  //         item => item.id === itenaryDetails?.id,
  //       );
  //       if (isAlready === undefined) {
  //         let list = [...itenaryList, downloadItenary];
  //         setItenaryList(list);
  //       }
  //       setViewLoading(false);
  //       Alert.alert('Downloaded Successfully');
  //     });
  //   } catch (e) {
  //     setViewLoading(false);
  //     console.log('Error', e);
  //   }
  // };

  const _logout = async () => {
      try {
        const responseData = await logOut(authToken);
        if (responseData.statusCode === 200) {
          setAuthToken(null);
          navigation.navigate('LogIn');
        } else {
          setAuthToken(null);
          navigation.navigate('LogIn');
        }
      } catch (e) {
        setAuthToken(null);
        navigation.navigate('LogIn');
      }
    };

  const _checkAccess = async () => {
    try {
      setViewLoading(true);
      const responseData = await GetUserDetails(authToken);
      if (responseData.statusCode === 200) {
        console.log('responseData in get balance', responseData);

        setBalance(responseData?.data);
        if(!responseData?.data?.hasActivePlan){
          _logout();
        }
      } else if (responseData.statusCode === 401) {
        setAuthToken(null);
        navigation.navigate('LogIn');
      }
      setViewLoading(false);
    } catch (e) {
      console.log('Error', e);
      setViewLoading(false);

    }
  };

  useEffect(() => {
    _checkAccess();
  }, []);

  useEffect(() => {
    _getItenaryFromShopify();
  }, [route?.params?.itenaryDetails]);

  const _getItenaryFromShopify = async () => {
    try {
      const res = await GetItenaryFromShopify(
        parseInt(itenaryDetails?.id), authToken
      );
      if (res.statusCode === 200) {
        setShopifyData(res?.data);
      } else if (res.statusCode === 401) {
        setAuthToken(null);
        navigation.navigate('LogIn');
      }
    } catch (e) {
      console.log('Error', e);
    }
  };
  const confirmView = () => {
    const url = `https://www.diytinerary.com/`;
    if(balance?.hasActivePlan) {
      _viewDetail();
    } else {
      Alert.alert(
        'You Do not have Access.',
        `Please visit the following link:\n\n${url}`,
        [
          {
            text: 'Open Website',
            onPress: () => Linking.openURL(url),
          },
          { text: 'Cancel', style: 'cancel' },
        ],
        { cancelable: true }
      );    
    }
  };
  


  const _setFav = favVal => {
    if (favVal) {
      _markFav();
    } else {
      _unmarkFav();
    }
  };

  return (
    <ScrollView>
      <View style={styles.containerView}>
        <Header isBack={true} />
        <TouchableOpacity
          style={{
            alignItems: 'flex-end',
            position: 'absolute',
            top: 100,
            right: 50,
            zIndex: 1,
          }}
          onPress={() => _setFav(!isFav)}>
          {isLoading ? (
            <ActivityIndicator />
          ) : (
            <Image
              source={isFav ? selectheart : heart}
              style={styles.heartImg}
              resizeMode="contain"
            />
          )}
        </TouchableOpacity>
        <View style={styles.contentWrap}>
          <Image
            source={{uri: itenaryDetails?.image_src}}
            style={styles.placeImg}
          />
          <View style={{width: '60%'}}>
            <Text style={styles.rightText}>{itenaryDetails?.title}</Text>
            {/* <Text style={defaultStyles.text12_Regular}>
              Rs {itenaryDetails?.budget ? itenaryDetails?.budget : '0.00'}
              <Text style={{fontSize: 10}}> Tax included.</Text>
            </Text> */}
            <Text style={styles.notes}>
              Whether you're traveling as a group or a couple or a family, you
              need only 1 itinerary
            </Text>
            <Button
              onPress={confirmView}
              customStyle={{height: 28, width: 200, marginBottom: 10}}
              label={balance?.hasActivePlan ? 'View' : 'No Access'}
              loading={viewLoading}
              labelStyle={{fontSize: 12, fontWeight: '100'}}
            />
            {/* <Button
              onPress={confirmDownload}
              customStyle={{height: 28}}
              label={'Download'}
              loading={isLoading}
              labelStyle={{fontSize: 12, fontWeight: '100'}}
            /> */}
          </View>
        </View>
        {/* <Text style={styles.descLabel}>
          {<html>`${itenaryDetails?.description` </html>}
        </Text> */}
        <View style={{flex: 1, paddingHorizontal: 30, marginTop: 20}}>
          <RenderHtml contentWidth={width} source={source} />
        </View>
        <TouchableOpacity
          style={styles.dropTouchWrap}
          onPress={() => _openDescription(1)}>
          <View style={styles.dropDownWrap}>
            <Text style={styles.dropLabel}>Best month to visit</Text>
            <Image source={downArrow} style={styles.dropImage} />
          </View>
          {openDesc === 1 ? (
            <Text style={styles.detailLabel}>
              {shopifyData?.best_time_to_visit
                ? shopifyData?.best_time_to_visit
                : 'NA'}
            </Text>
          ) : (
            <View style={styles.separator} />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.dropTouchWrap}
          onPress={() => _openDescription(2)}>
          <View style={styles.dropDownWrap}>
            <Text style={styles.dropLabel}>
              Budget for 2 people (excluding flights)
            </Text>
            <Image source={downArrow} style={styles.dropImage} />
          </View>
          {openDesc === 2 ? (
            <Text style={styles.detailLabel}>
              {shopifyData?.trip_cost_2_ppl
                ? shopifyData?.trip_cost_2_ppl
                : 'NA'}
            </Text>
          ) : (
            <View style={styles.separator} />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.dropTouchWrap}
          onPress={() => _openDescription(3)}>
          <View style={styles.dropDownWrap}>
            <Text style={styles.dropLabel}>Mood/Type of Vacation</Text>
            <Image source={downArrow} style={styles.dropImage} />
          </View>
          {openDesc === 3 ? (
            <Text style={styles.detailLabel}>
              {shopifyData?.mood ? shopifyData?.mood : 'NA'}
            </Text>
          ) : (
            <View style={styles.separator} />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.dropTouchWrap}
          onPress={() => _openDescription(4)}>
          <View style={styles.dropDownWrap}>
            <Text style={styles.dropLabel}>Kid Friendly Itinerary</Text>
            <Image source={downArrow} style={styles.dropImage} />
          </View>
          {openDesc === 4 ? (
            <Text style={styles.detailLabel}>
              {shopifyData?.kidfriendly ? shopifyData?.kidfriendly : 'NA'}
            </Text>
          ) : (
            <View style={styles.separator} />
          )}
        </TouchableOpacity>
        <Footer />
      </View>
    </ScrollView>
  );
};
