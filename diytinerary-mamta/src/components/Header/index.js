import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {defaultStyles} from '../../config/theme';
import back from '../../assets/images/back.png';
import logo from '../../assets/images/logo.png';
import {Button} from '../Button';
const width = Dimensions.get('window').width;
export const Header = ({isBack, isRightChild, shareFile, onDownloadPress, loading}) => {
  const navigation = useNavigation();

  const _goBack = () => {
    navigation.goBack();
  };

  const _download = () => {
    onDownloadPress();
  };

  return (
    <>
      <Image source={logo} style={styles.logoStyle} resizeMode="contain" />
      {isBack && (
        <View style={styles.backWrap}>
          <TouchableOpacity style={styles.backTouchWrap} onPress={_goBack}>
            <>
              <Image source={back} style={styles.backImg} />
              <Text style={defaultStyles.text12_Bold}>Back</Text>
            </>
          </TouchableOpacity>
          {isRightChild ? (
            <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            <Button
              onPress={_download}
              customStyle={{height: 28, width: 120, borderRadius: 6, marginRight: 5}}
              label={'Download Now'}
              loading={loading}
              labelStyle={{fontSize: 12, fontWeight: '100'}}
            />
            <Button 
              onPress={shareFile}
              customStyle={{height: 28, width: 120, borderRadius: 6}}
              label={'Share PDF'} 
              labelStyle={{fontSize: 12, fontWeight: '100'}}
            />
            </View>
          ) : undefined}
        </View>
      )}
      {}
    </>
  );
};

const styles = StyleSheet.create({
  logoStyle: {
    height: 80,
    width: '70%',
    resizeMode: 'contain',
  },
  backWrap: {
    alignItems: 'center',
    padding: 15,
    height: 60,
    width: '100%',
    justifyContent: 'space-between',
    flexDirection: 'row',
    zIndex: 1,
  },
  backImg: {
    height: 25,
    width: 25,
    resizeMode: 'contain',
    marginRight: 8,
  },
  backTouchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
