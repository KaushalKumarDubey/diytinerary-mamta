import React, {useEffect, useState} from 'react';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  View,
  Text,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import {Header} from '../../components/Header';
import styles from './styles';
import {FloatingLabelInput} from 'react-native-floating-label-input';
import {GetUserDetails} from './api/getUserDetails';
import {useStore} from '../../hooks/useStore';
import {Button} from '../../components/Button';
import {ResetPassword} from './api/resetPassword';
import {useNavigation} from '@react-navigation/native';

export const UserDetails = ({route}) => {
  const resetPass = route?.params?.resetPassword;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [isReset, setReset] = useState(resetPass);
  const [isLoading, setLoading] = useState(true);
  const [isUpdating, setUpdating] = useState(false);
  const {authToken, setAuthToken} = useStore();
  const navigation = useNavigation();

  const setUserDetails = async () => {
    let responseData = await GetUserDetails(authToken);
    setLoading(false);
    if (responseData && responseData.statusCode === 200) {
      setName(
        responseData?.data?.first_name + ' ' + responseData?.data?.last_name,
      );
      setEmail(responseData?.data?.email);
      setMobile(responseData?.data?.mobile);
    } else if (responseData.statusCode === 401) {
      setAuthToken(null);
      navigation.navigate('LogIn');
    }
  };

  useEffect(() => {
    setUserDetails();
  }, []);

  const updatePassword = async () => {
    if (password === newPassword) {
      setUpdating(true);
      let responseData = await ResetPassword(authToken, password);
      setUpdating(false);
      setReset(false);
      if (responseData && responseData.statusCode === 200) {
        Alert.alert('Password Reset Successfully');
        if (resetPass) {
          navigation.navigate('Dashboard');
        }
      } else if (responseData.statusCode === 401) {
        setAuthToken(null);
        navigation.navigate('LogIn');
      } else {
        Alert.alert(responseData?.message);
      }
    } else {
      Alert.alert('Password and Confirm Password not match');
    }
  };

  if (isLoading) {
    return <ActivityIndicator />;
  }

  return (
    <KeyboardAwareScrollView
      enableOnAndroid={true}
      contentContainerStyle={{flex: 1}}>
      <View style={styles.containerView}>
        <View style={{marginLeft: -16}}>
          <Header isBack={true} />
        </View>

        <View style={{marginTop: 30}} />
        <View style={styles.inputWrap}>
          <FloatingLabelInput
            label={'Full Name'}
            value={name}
            autoCapitalize={false}
            labelStyles={{color: '#828282'}}
            customLabelStyles={styles.labelStyle}
            inputStyles={styles.inputStyle}
            containerStyles={styles.containerStyle}
            onChangeText={setName}
            editable={false}
          />
        </View>
        <View style={styles.inputWrap}>
          <FloatingLabelInput
            label={'Mobile Number'}
            value={mobile}
            autoCapitalize={false}
            labelStyles={{color: '#828282'}}
            customLabelStyles={styles.labelStyle}
            inputStyles={styles.inputStyle}
            containerStyles={styles.containerStyle}
            onChangeText={setMobile}
            editable={false}
          />
        </View>
        <View style={styles.inputWrap}>
          <FloatingLabelInput
            label={'Email'}
            value={email}
            autoCapitalize={false}
            labelStyles={{color: '#828282'}}
            customLabelStyles={styles.labelStyle}
            inputStyles={styles.inputStyle}
            containerStyles={styles.containerStyle}
            onChangeText={setEmail}
            editable={false}
          />
        </View>
        <View style={{width: '100%', height: 52, paddingHorizontal: 18}}>
          <Text style={styles.resetLink} onPress={() => setReset(!isReset)}>
            Reset Your Password
          </Text>
        </View>
        {isReset && (
          <View>
            <View style={styles.inputWrap}>
              <FloatingLabelInput
                label={'New Password'}
                value={password}
                autoCapitalize={false}
                labelStyles={{color: '#828282'}}
                customLabelStyles={styles.labelStyle}
                inputStyles={styles.inputStyle}
                containerStyles={styles.containerStyle}
                onChangeText={setPassword}
              />
            </View>
            <View style={styles.inputWrap}>
              <FloatingLabelInput
                label={'Confirm New Password'}
                value={newPassword}
                autoCapitalize={false}
                labelStyles={{color: '#828282'}}
                customLabelStyles={styles.labelStyle}
                inputStyles={styles.inputStyle}
                containerStyles={styles.containerStyle}
                onChangeText={setNewPassword}
              />
            </View>
            <View style={{alignItems: 'center'}}>
              <Button
                onPress={updatePassword}
                customStyle={{height: 28}}
                label={'Save'}
                loading={isUpdating}
                labelStyle={{fontSize: 12, fontWeight: '100'}}
              />
            </View>
          </View>
        )}
      </View>
    </KeyboardAwareScrollView>
  );
};
