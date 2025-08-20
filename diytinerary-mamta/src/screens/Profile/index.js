import React, {useEffect, useState} from 'react';
import {View, Text, Image, TouchableOpacity, Alert} from 'react-native';
import {Header} from '../../components/Header';
import styles from './styles';
import downArrow from '../../assets/images/rightArrow.png';
import logout from '../../assets/images/logout.png';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {Footer} from '../../components/Footer';
import {useStore} from '../../hooks/useStore';
import {GetBalance} from './api/getBalance';
import {logOut} from './api/logout';
export const Profile = () => {
  const navigation = useNavigation();
  const [balance, setBalance] = useState(null);
  const {authToken, setAuthToken} = useStore();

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
  },[isFocused]);

  const _goToUserDetails = () => {
    navigation.navigate('UserDetails');
  };
  const _goToViews = () => {
    navigation.navigate('Views');
  };

  const _goToOrders = () => {
    navigation.navigate('OrderList')
  }
  const _getBalance = async () => {
    try {
      const responseData = await GetBalance(authToken);
      if (responseData.statusCode === 200) {
        setBalance(responseData?.data);
      }
    } catch (e) {
      console.log('Error', e);
    }
  };
  const _logoutModal = () => {
    Alert.alert('Confirm Logout', 'Are you sure want to logout?', [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: () => _logout(),
        style: 'cancel',
      },
    ]);
  };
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
  useEffect(() => {
    _getBalance();
  }, []);
  return (
    <View style={styles.containerView}>
      <Header />
      <TouchableOpacity
        style={[styles.dropDownWrap, {marginTop: 70}]}
        onPress={_goToUserDetails}>
        <Text style={styles.dropLabel}>My Profile</Text>
        <Image source={downArrow} style={styles.dropImage} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.dropDownWrap} onPress={_goToViews}>
        <Text style={styles.dropLabel}>Views</Text>
        <Image source={downArrow} style={styles.dropImage} />
      </TouchableOpacity>
      {/* <TouchableOpacity style={styles.dropDownWrap} onPress={_goToOrders}>
        <Text style={styles.dropLabel}>My Orders</Text>
        <Image source={downArrow} style={styles.dropImage} />
      </TouchableOpacity> */}
      <TouchableOpacity style={styles.dropDownWrap} onPress={_logoutModal}>
        <Text style={styles.dropLabel}>Logout</Text>
        <Image source={logout} style={styles.logoutImage} />
      </TouchableOpacity>
      {balance ? (
        <>
          {!balance.is_unlimited ? (
            <>
              <View style={styles.subscriptionView}>
                <Text style={styles.dropLabel}>Views Available</Text>
                <Text>
                  {balance?.num_of_views_left}/{balance?.num_of_views}
                </Text>
              </View>
              <View style={styles.viewDownloadWRap}>
                <Text style={styles.dropLabel}>Downloads Available</Text>
                <Text>
                  {balance?.num_of_downloads_left}/{balance?.num_of_downloads}
                </Text>
              </View>
            </>
          ) : (
            <View style={{marginTop: 20}} />
          )}
          <View style={styles.viewDownloadWRap}>
            <Text style={styles.dropLabel}>Subscription Expiry</Text>
            <Text>{balance?.expiry}</Text>
          </View>
        </>
      ) : null}

      <View style={styles.footerWrap}>
        <Footer />
      </View>
    </View>
  );
};
