import React from 'react';
import {
  Text,
  Image,
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Linking,
} from 'react-native';
import logo from '../../assets/images/logo.png';
import facebook from '../../assets/images/facebook.png';
import instagram from '../../assets/images/instagram.png';
import youtube from '../../assets/images/youtube.png';
import {colors, defaultStyles} from '../../config/theme';
const width = Dimensions.get('window').width;
const loadInBrowser = uri => {
  Linking.openURL(uri).catch(err => console.error("Couldn't load page", err));
};

export const Footer = ({onPress, label, customStyle, labelStyle}) => {
  return (
    <View style={styles.container}>
      <View style={{width: '80%', marginRight: 20}}>
        <Image source={logo} style={styles.logoImg} />
        <Text style={styles.descLabel}>
          We make DIY ITINERARIES under the name DIYTINERARY - World's First DIY
          ITINERARY ™️
        </Text>
        <Text>Copyright @2023</Text>
      </View>
      <View style={{width: '10%'}}>
        <TouchableOpacity
          onPress={() =>
            loadInBrowser('https://instagram.com/lifewiththesinghsisters')
          }>
          <Image source={instagram} style={styles.socialImg} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            loadInBrowser('https://www.facebook.com/lifewiththesinghsisters')
          }>
          <Image source={facebook} style={styles.socialImg} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => loadInBrowser('https://youtube.com/@Diytinerary')}>
          <Image source={youtube} style={styles.socialImg} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderColor: colors.btnBorder,
    borderWidth: 1,
    backgroundColor: colors.btnColor,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    marginHorizontal: 5,
  },
  logoImg: {
    height: 30,
    width: 80,
    resizeMode: 'contain',
    marginBottom: 5,
  },
  socialImg: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    marginVertical: 5,
  },
  descLabel: {
    fontSize: 14,
    verticalAlign: 'center',
    marginBottom: 30,
  },
  btnLabel: {
    ...defaultStyles.textMedium,
    fontWeight: '700',
    fontSize: 18,
  },
});
