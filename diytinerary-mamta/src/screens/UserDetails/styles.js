import {StyleSheet, Dimensions} from 'react-native';
import {colors, defaultStyles} from '../../config/theme';
const width = Dimensions.get('window').width;

const styles = StyleSheet.create({
  containerView: {
    flex: 1,
    // alignItems: 'center',
    backgroundColor: colors.bgColor,
    paddingHorizontal: 16,
  },
  labelStyle: {
    fontSizeFocused: 15,
    ...defaultStyles.textMedium,
    colorFocused: colors.inputColor,
    colorBlurred: colors.inputColor,
  },
  inputWrap: {
    height: 70,
    width: width * 0.9,
  },
  containerStyle: {
    borderBottomWidth: 1,
    height: 40,
    backgroundColor: colors.bgColor,
    borderColor: colors.borderColor,
  },
  inputStyle: {
    paddingVertical: 5,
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
    paddingRight: 20,
    fontWeight: 'bold',
  },
});

export default styles;
