import {
  verticalScale,
  moderateScale,
} from '../components/atoms/scalingMobile/scalingMobile';
import {Platform} from 'react-native';
export const colors = {
  info: '#62B1F6',
  success: '#3EB400',
  danger: '#ed3b5b',
  warning: '#ffc02d',
  light: '#fcfcfc',
  white: '#ffffff',
  gray: '#808080',
  darkgray: '#636363',
  lightgray: '#848d95',
  border: '#e4e4e4',
  borderlight: '#f1f1f1',
  toastSuccess: 'rgba(92, 184, 92, 0.9)',
  toastError: 'rgba(217, 83, 79, 0.9)',
  bgLightGray: '#f5f5f5',
  bgGray: '#b6b8c2',
  bgSlate: '#e4e6ef',
  bgColor: '#FFFFFF',
  black: '#000',
  // main colors
  primary: '#7fb8c4',
  secondary: '#f16b52',
  inputColor: '#828282',
  textColorDark: '#000',
  btnColor: '#F2F8F9',
  btnBorder: '#7FB7C4',
  borderColor: '#e6e6e6',
  linkColor: '#F16B52',
  orangeColor: '#FF7F50',
};
export const defaultStyles = {
  card: {
    backgroundColor: colors.btnColor,
    elevation: 2,
    shadowColor: '#fff',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.5,
    shadowRadius: 1,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: colors.btnBorder,
  },
  xLarge: {
    fontSize: verticalScale(22),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Bold',
  },
  text20_Regular: {
    fontSize: verticalScale(20),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Regular',
  },
  text20_Bold: {
    fontSize: verticalScale(20),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Bold',
  },
  text18_Bold: {
    fontSize: verticalScale(18),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Bold',
  },
  text18_Regular: {
    fontSize: verticalScale(18),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Regular',
  },
  text16_Bold: {
    fontSize: verticalScale(16),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Bold',
  },
  text16_Regular: {
    fontSize: verticalScale(16),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Regular',
  },
  text14_Bold: {
    fontSize: verticalScale(14),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Bold',
  },
  text14_Regular: {
    fontSize: verticalScale(14),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Regular',
  },
  text12_Bold: {
    fontSize: verticalScale(12),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Bold',
  },
  text12_Regular: {
    fontSize: verticalScale(12),
    color: colors.textColorDark,
    fontFamily: 'Montserrat-Regular',
  },

  italicBold: {
    fontFamily: 'Montserrat-BoldItalic',
  },

  roundedBtn: {
    borderRadius: 30,
    backgroundColor: colors.border,
    paddingHorizontal: 15,
    paddingVertical: 6,
  },
  textBold: {
    fontFamily: 'Montserrat-Bold',
  },
  textRegular: {
    fontFamily: Platform.OS === 'android' ? 'Roboto-Regular' : 'Roboto.regular',
  },
  textMedium: {
    fontFamily: 'Montserrat-Regular',
  },
  hGap: {
    paddingHorizontal: 20,
  },
  hGap10: {
    paddingHorizontal: 10,
  },
  vGap: {
    paddingVertical: 20,
  },
  vGap10: {
    paddingVertical: 10,
  },
};
export default {
  colors,
  defaultStyles,
};
