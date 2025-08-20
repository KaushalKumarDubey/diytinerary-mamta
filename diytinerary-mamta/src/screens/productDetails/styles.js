import {StyleSheet, Dimensions} from 'react-native';
import {colors, defaultStyles} from '../../config/theme';
const width = Dimensions.get('window').width;

const styles = StyleSheet.create({
  containerView: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.bgColor,
  },

  contentWrap: {
    flexDirection: 'row',
    width: '100%',
    padding: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  placeImg: {
     width: '35%', 
     height: '100%',
    resizeMode: 'stretch',
    marginRight: 10,
  },

  heartImg: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
  },

  descLabel: {
    fontSize: 12,
    padding: 15,
    lineHeight: 20,
  },

  rightText: {
    ...defaultStyles.text14_Bold,
    flexWrap: 'wrap',
  },

  notes: {
    fontSize: 14,
    flexWrap: 'wrap',
    marginVertical: 15,
  },

  dropDownWrap: {
    width: '98%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dropTouchWrap: {
    width: '80%',
  },
  detailLabel: {
    fontSize: 14,
    textAlign: 'left',
    color: colors.inputColor,
    fontWeight: '600',
    marginBottom: 8,
  },

  descWidth: {
    width: width,
  },
  dropLabel: {
    fontSize: 14,
    flexWrap: 'wrap',
    marginVertical: 8,
  },

  dropImage: {
    height: 15,
    width: 15,
    resizeMode: 'contain',
  },

  separator: {
    borderBottomWidth: 1,
    borderColor: colors.btnBorder,
  },
});

export default styles;
