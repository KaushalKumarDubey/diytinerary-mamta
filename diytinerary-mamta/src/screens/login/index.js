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
import {loginUser} from './api/loginApi';
import {useStore} from '../../hooks/useStore';

export const LoginScreen = ({}) => {
  const navigation = useNavigation();
  const [emailId, setEmailId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setLoading] = useState(false);
  const {setAuthToken} = useStore();

  const onLoginPress = async () => {
    if (!emailId || !password) {
      Alert.alert('All fields required');
    } else {
      setLoading(true);
      const responseData = await loginUser(emailId, password);
      setLoading(false);
      if (responseData?.statusCode === 200 || responseData?.statusCode === 201) {
        if(responseData?.data?.asActivePlan) {
          setAuthToken('Bearer ' + responseData?.data?.access_token);
          navigation.navigate('Dashboard');
        } else {
          const url = `https://www.diytinerary.com`;
          Alert.alert(
                  'You do not have access.',
                  `Please open the website to access the itineraries ${url}`,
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
      } else {
        Alert.alert(responseData?.message);
      }
    }
  };

  return (
    <View style={styles.containerView}>
      <Header />
      <Text style={styles.logoText}>
        Your login details have been shared on your email id
      </Text>
      <View style={styles.loginFormView}>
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
        <View style={styles.inputWrap}>
          <FloatingLabelInput
            label={'Password'}
            isPassword={true}
            value={password}
            customShowPasswordImage={showPassword}
            customHidePasswordImage={hidePassword}
            labelStyles={{color: '#828282'}}
            customLabelStyles={styles.labelStyle}
            inputStyles={styles.inputStyle}
            containerStyles={styles.containerStyle}
            onChangeText={setPassword}
            showPasswordImageStyles={styles.imageStyle}
          />
        </View>
        <TouchableHighlight
          style={styles.btnWrap}
          onPress={onLoginPress}
          underlayColor={colors.btnBorder}>
          {isLoading ? (
            <ActivityIndicator />
          ) : (
            <Text style={styles.btnLabel}>Login</Text>
          )}
        </TouchableHighlight>
        <View
          style={{
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            height: 52,
            padding: 18,
          }}>
          <Text
            style={styles.resetLink}
            onPress={() => navigation.navigate('ForgotPassword')}>
            Forgot Password
          </Text>
        </View>
        <View
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignSelf: 'flex-end',
            marginTop: 50,
          }}>
          <Text>
            Hello, The app is currently only available for our ULTIMATE
            ITINERARY KIT subscribers on{' '}
            <Text
              style={{color: 'blue'}}
              onPress={() => Linking.openURL('https://www.diytinerary.com')}>
              www.diytinerary.com
            </Text>
          </Text>
          <Text style={{marginTop: 10}}>
            We will soon be opening the app to everyone, until then please feel
            free to visit{' '}
            <Text
              style={{color: 'blue'}}
              onPress={() => Linking.openURL('https://www.diytinerary.com')}>
              www.diytinerary.com
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
};
