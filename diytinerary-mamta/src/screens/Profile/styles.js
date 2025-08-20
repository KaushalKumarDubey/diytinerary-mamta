import {StyleSheet, Dimensions} from 'react-native';
import {colors, defaultStyles} from '../../config/theme';

const styles = StyleSheet.create({
  containerView: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.bgColor,
  },
  logoStyle: {
    height: 80,
    width: '70%',
  },
  dropDownWrap: {
    width: '85%',
    borderBottomWidth: 1,
    borderColor: colors.btnBorder,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 15,
    paddingVertical: 2,
    marginTop: 8,
  },

  dropLabel: {
    ...defaultStyles.text12_Regular,
    flexWrap: 'wrap',
    marginVertical: 8,
  },

  dropImage: {
    height: 15,
    width: 15,
    resizeMode: 'contain',
  },

  footerWrap: {
    position: 'absolute',
    bottom: 2,
  },
  subscriptionView: {
    marginTop: 20,
    width: '85%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 15,
  },
  viewDownloadWRap: {
    width: '85%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 15,
  },
  logoutImage: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
  },
});

export default styles;
