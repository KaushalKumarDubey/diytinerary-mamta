import { StyleSheet, Dimensions} from 'react-native';
import {colors, defaultStyles} from '../../config/theme';

const windowWidth = Dimensions.get('window').width;
const styles = StyleSheet.create({
  imgContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    ...defaultStyles.card,
    marginBottom: 10,
    padding: 5,
    backgroundColor: colors.btnColor,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    flexWrap: 'wrap', 
    width: '100%',
  },
  subtitle: {
    ...defaultStyles.text12_Regular,
    marginVertical: 4,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
    borderRadius: 6,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  rowWrap: {
    alignSelf: 'center',
    flexDirection: 'row',
    width: '100%',
    marginBottom: 8,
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
  bottomRow: {
    justifyContent: 'space-between',
    flexDirection: 'row'
  }
});

export default styles;
