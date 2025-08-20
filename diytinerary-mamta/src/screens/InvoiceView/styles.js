import {StyleSheet, Dimensions} from 'react-native';
import {colors} from '../../config/theme';
const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

const styles = StyleSheet.create({
  containerView: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.bgColor,
  },
  pdfStyle: {
    height: height,
    width: '100%',
    marginTop: 20,
    flex: 1,
  },
});

export default styles;
