import {StyleSheet} from 'react-native';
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

  searchWrap: {
    backgroundColor: colors.btnColor,
    height: 50,
    width: '85%',
    borderColor: colors.btnBorder,
    borderWidth: 1,
    borderRadius: 5,
    padding: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    height: 40,
    width: '88%',
    marginRight: 8,
    color: '#000',
  },
  searchImg: {
    height: 25,
    width: 25,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  filterImg: {
    height: 35,
    width: 35,
    resizeMode: 'contain',
  },
  listWrap: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 12,
  },
  rowWrap: {
    ...defaultStyles.card,
    width: '97%',
    height: 190,
    alignSelf: 'center',
    paddingVertical: 5,
    paddingHorizontal: 8,
  },
  placeImg: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
  },
  placeLabel: {
    fontWeight: '700',
    fontSize: 12,
  },
  priceLabel: {
    fontWeight: '500',
    fontSize: 12,
  },
  separator: {
    height: 10,
    backgroundColor: '#fff',
    width: '100%',
  },
});

export default styles;
