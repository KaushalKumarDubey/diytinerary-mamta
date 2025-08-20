import React, {useEffect} from 'react';
import {Platform, SafeAreaView, Alert} from 'react-native';
import {AppNavigator} from './src/navigation/navigation';
import 'react-native-gesture-handler';
import RNScreenshotPrevent from 'react-native-screenshot-prevent';
import SplashScreen from 'react-native-splash-screen';
import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid} from 'react-native';

const App = () => {
  async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;
    if (enabled) {
      requestNotificationPermission
    } 
  }

  const requestNotificationPermission = async () => {
    if(Platform.OS ==="android"){
      try {
        PermissionsAndroid.check('android.permission.POST_NOTIFICATIONS').then(
          response => {
            if(!response){
              PermissionsAndroid.request('android.permission.POST_NOTIFICATIONS',{
                  title: 'Notification',
                  message:
                    'App needs access to your notification ' +
                    'so you can get Updates',
                  buttonNeutral: 'Ask Me Later',
                  buttonNegative: 'Cancel',
                  buttonPositive: 'OK',
              })
            }
          }
        ).catch(
          err => {
            console.log("Notification Error=====>",err);
          }
        )
      } catch (err){
        console.log(err);
      }
    }
  };

  const checkToken = async () => {
    const fcmToken = await messaging().getToken();
    if (fcmToken) {
      console.log('fcm token=====',fcmToken);
    }
  };

  useEffect(() => {
    requestUserPermission();
    requestNotificationPermission();
  });

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      let title = remoteMessage?.notification?.title;
      const description = remoteMessage?.notification?.body;
      Alert.alert(title, description);
    });
    checkToken();
    return unsubscribe;
  }, []);

  SplashScreen.hide();
  RNScreenshotPrevent.enabled(true);
  if (Platform.OS === 'ios') {
    RNScreenshotPrevent.enableSecureView();
  }
  return (
    <SafeAreaView style={{flex: 1}}>
      <AppNavigator />
    </SafeAreaView>
  );
};

export default App;
