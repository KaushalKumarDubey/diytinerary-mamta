import {StyleSheet, Dimensions} from 'react-native';
import {colors, defaultStyles} from '../../config/theme';
const width = Dimensions.get('window').width;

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
    height: 70,
    width: '100%',
    backgroundColor: colors.btnColor,
    padding: 5,
    justifyContent: 'space-between',
  },
  placeImg: {
    height: 60,
    width: 60,
    resizeMode: 'cover',
  },
  placeLabel: {
    ...defaultStyles.text12_Regular,
    flexWrap: 'wrap',
    width: '80%',
    paddingRight: 8,
    numberOfLines: 2,
    ellipsizeMode: 'tail',
    marginLeft: 5,
  },
  priceLabel: {
    fontSize: 16,
  },
  seprator: {
    height: 10,
    backgroundColor: '#fff',
    width: '100%',
  },
  listWrap: {
    marginTop: 50,
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
  },
});

export default styles;
