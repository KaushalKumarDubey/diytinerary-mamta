import {StyleSheet} from 'react-native';
import {colors, defaultStyles} from '../../config/theme';

const styles = StyleSheet.create({
  containerView: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.bgColor,
  },
  rowWrap: {
    ...defaultStyles.card,
    alignSelf: 'center',
    flexDirection: 'row',
    height: 80,
    width: '100%',
    backgroundColor: colors.btnColor,
    padding: 5,
    justifyContent: 'space-between',
  },
  placeImg: {
    height: 70,
    width: 70,
    marginRight: 5
  },
  placeLabel: {
    ...defaultStyles.text14_Regular,
    flexWrap: 'wrap',
    width: '100%',
    marginBottom: 5,
  },
  priceLabel: {
    fontSize: 16,
  },
  viewLink: {
    fontSize: 14,
    color: colors.linkColor,
    textDecorationLine: 'underline',
    textDecorationStyle: 'solid',
    textDecorationColor: colors.linkColor,
    fontStyle: 'italic',
    alignSelf: 'flex-end',
    paddingRight: 20,
    fontWeight: 'bold',
  },
  separator: {
    height: 10,
    backgroundColor: '#fff',
    width: '100%',
  },
});

export default styles;
