import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  NativeModules,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {Header} from '../../components/Header';
import styles from './styles';
import {useStore} from '../../hooks/useStore';
import trash from '../../assets/images/trash.png';
// import FileViewer from 'react-native-file-viewer';
import {useIsFocused, useNavigation} from '@react-navigation/native';

export const Download = () => {
  const navigation = useNavigation();
  const {itenaryList, authToken, setItenaryList} = useStore();
  const [isLoading, setIsLoading] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused && !authToken) {
      Alert.alert('', 'You have to login for accessing this feature', [
        {
          text: 'Login',
          onPress: () => navigation.navigate('LogIn'),
        },
        {
          text: 'Cancel',
        },
      ]);
    }
  },[isFocused]);

  const _goToPdfView = item => {
    navigation.navigate('PdfView', {
      showDownload: false,
      itinaryUrl: item?.url,
      title: item?.title,
      image: item.image,
    });
  };

  const _deleteItenary = title => {
    setIsLoading(true);
    const updatedList = itenaryList.filter(item => item.title !== title);
    setItenaryList(updatedList);
    setIsLoading(false);
  }

  const _renderItem = ({item}) => {
    return (
      <TouchableOpacity
        style={styles.rowWrap}
        onPress={() => _goToPdfView(item)}>
          <View style={{flexDirection: 'row', flex: 1}}>
            <Image source={{uri: item.image}} style={styles.placeImg} />
            <Text style={styles.placeLabel}>{item.title} </Text>
          </View>
        <TouchableOpacity
            style={{paddingTop: 15, paddingRight: 5}}
            onPress={() => _deleteItenary(item?.title)}>
            {isLoading ? (
              <ActivityIndicator />
            ) : (
              <Image
                source={trash}
                style={{width: 20, height: 20}}
                resizeMode="contain"
              />
            )}
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const _renderSeparator = () => {
    return <View style={styles.seprator} />;
  };

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No items to display</Text>
    </View>
  );

  return (
    <View style={styles.containerView}>
      <Header />
      <View style={styles.listWrap}>
        <FlatList
          data={itenaryList}
          renderItem={_renderItem}
          ItemSeparatorComponent={_renderSeparator}
          ListEmptyComponent={ListEmptyComponent}
        />
      </View>
    </View>
  );
};
