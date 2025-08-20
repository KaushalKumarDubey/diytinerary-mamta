import React, {useState} from 'react';
import styles from './styles';
import {
  Text,
  View,
  TouchableHighlight,
  ActivityIndicator,
  Alert,
  Linking,
} from 'react-native';
import {Header} from '../../components/Header';
import {FloatingLabelInput} from 'react-native-floating-label-input';
import showPassword from '../../assets/images/view.png';
import hidePassword from '../../assets/images/hide.png';
import {useNavigation} from '@react-navigation/native';
import {colors} from '../../config/theme';
import {forgotPassword, verifyOtp} from './api/forgotPasswordApi';
import {useStore} from '../../hooks/useStore';
import {validateEmail} from '../../utils/validateEmail';

export const ForgotPasswordScreen = ({}) => {
  const navigation = useNavigation();
  const [emailId, setEmailId] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState('');
  const [isLoading, setLoading] = useState(false);
  const {setAuthToken} = useStore();
  const [token, setToken] = useState('');

  const onSendOtp = async () => {
    if (!emailId) {
      Alert.alert('EmailId required');
    } else if (!validateEmail(emailId)) {
      Alert.alert('Please enter a valid email id');
    } else {
      setLoading(true);
      const responseData = await forgotPassword(emailId);
      setLoading(false);
      if (responseData?.statusCode === 200) {
        setShowOtp(true);
        // if (responseData?.data?.access_token) {
        //   setShowOtp(true);
        //   setToken(responseData?.data?.access_token);
        // } else {
        //   Alert.alert('Email id not registered.');
        // }
      } else {
        Alert.alert(responseData?.message);
      }
    }
  };

  const confirmOtp = async () => {
    setLoading(true);
    const responseData = await verifyOtp(otp, emailId);
    setLoading(false);
    if (responseData?.statusCode === 200) {
      setAuthToken('Bearer ' + responseData?.data?.access_token);
      navigation.navigate('Dashboard');
      //navigation.navigate('UserDetails', {resetPassword: true});
    } else {
      setShowOtp(true);
      Alert.alert(responseData?.message);
    }
  };

  return (
    <View style={styles.containerView}>
      <Header isBack={true} />
      <Text style={styles.logoText}>
        {showOtp
          ? 'Please enter the valid otp'
          : 'Otp will be shared on your email id'}
      </Text>
      <View style={styles.loginFormView}>
        {showOtp ? (
          <View style={styles.inputWrap}>
            <FloatingLabelInput
              label={'OTP'}
              isPassword={true}
              value={otp}
              labelStyles={{color: '#828282'}}
              customLabelStyles={styles.labelStyle}
              inputStyles={styles.inputStyle}
              containerStyles={styles.containerStyle}
              onChangeText={setOtp}
            />
          </View>
        ) : (
          <View style={styles.inputWrap}>
            <FloatingLabelInput
              label={'Email ID'}
              value={emailId}
              autoCapitalize={false}
              labelStyles={{color: '#828282'}}
              customLabelStyles={styles.labelStyle}
              inputStyles={styles.inputStyle}
              containerStyles={styles.containerStyle}
              onChangeText={setEmailId}
            />
          </View>
        )}
        {showOtp ? (
          <TouchableHighlight
            style={styles.btnWrap}
            onPress={confirmOtp}
            underlayColor={colors.btnBorder}>
            {isLoading ? (
              <ActivityIndicator />
            ) : (
              <Text style={styles.btnLabel}>Confirm</Text>
            )}
          </TouchableHighlight>
        ) : (
          <TouchableHighlight
            style={styles.btnWrap}
            onPress={onSendOtp}
            underlayColor={colors.btnBorder}>
            {isLoading ? (
              <ActivityIndicator />
            ) : (
              <Text style={styles.btnLabel}>Send Otp</Text>
            )}
          </TouchableHighlight>
        )}
      </View>
    </View>
  );
};
