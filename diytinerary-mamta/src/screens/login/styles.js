import {StyleSheet, Dimensions} from 'react-native';
import {colors, defaultStyles} from '../../config/theme';
const width = Dimensions.get('window').width;

const styles = StyleSheet.create({
  containerView: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    backgroundColor: colors.bgColor,
  },
  logoStyle: {
    height: 80,
    width: '70%',
  },
  logoText: {
    ...defaultStyles.text16_Bold,
    ...defaultStyles.italicBold,
    marginVertical: 30,
    padding: 15,
  },
  loginFormView: {
    flex: 1,
    padding: 10,
    marginTop: 25,
    alignItems: 'center',
  },
  labelStyle: {
    fontSizeFocused: 15,
    ...defaultStyles.textMedium,
    colorFocused: colors.inputColor,
    colorBlurred: colors.inputColor,
  },
  inputWrap: {
    height: 90,
    width: width * 0.9,
  },
  containerStyle: {
    borderBottomWidth: 1,
    height: 40,
    backgroundColor: colors.bgColor,
    borderColor: colors.borderColor,
  },
  inputStyle: {
    paddingVertical: 10,
    fontSize: 15,
    color: colors.inputColor,
    placeholderColor: colors.inputColor,
    ...defaultStyles.textBold,
  },
  resetLink: {
    fontSize: 14,
    color: colors.linkColor,
    textDecorationLine: 'underline',
    textDecorationStyle: 'solid',
    textDecorationColor: colors.linkColor,
    fontStyle: 'italic',
    fontWeight: 'bold',
  },
  imageStyle: {
    heigh: 25,
    width: 25,
    tintColor: colors.inputColor,
  },
  btnWrap: {
    height: 54,
    width: 216,
    borderColor: colors.btnBorder,
    borderWidth: 1,
    backgroundColor: colors.btnColor,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  btnLabel: {
    ...defaultStyles.textMedium,
    fontWeight: '700',
    fontSize: 18,
  },
});

export default styles;
