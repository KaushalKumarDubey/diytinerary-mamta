import React, {useEffect, useRef, useState} from 'react';
import {ActivityIndicator,Platform, Linking, View, Text, PermissionsAndroid} from 'react-native';
import {Header} from '../../components/Header';
import styles from './styles';
import RNFS from 'react-native-fs';
import Pdf from 'react-native-pdf';
import Share from 'react-native-share';

import {useStore} from '../../hooks/useStore';
import {Alert} from 'react-native';

export const PdfView = ({route}) => {
  const {itenaryList, setItenaryList} = useStore();
  const [isLoading, setLoading] = useState(false);
  const [isPdfLoad, setPdfLoad] = useState(true);
  const [document, setDocument] = useState(null);
  const showDownload = route?.params?.showDownload;
  let url = route?.params?.itinaryUrl;

  url = url.replace(/^https:\/{3,}|(?<!:)\/{2,}/g, (match) => {
    return match.startsWith('https:') ? 'https://' : '/';
  });
  const image = route?.params?.image;
  const title = route?.params?.title;
  const getPdfName = () => {
    console.log("url==============", url);
    if (url) {
      //return url.split('/').pop();
      return 'itinerary.pdf'
    }
  };

  useEffect(() => {
    // Remove old cached PDF file
    const filePath = `${RNFS.DocumentDirectoryPath}/export?format=pdf`;
    RNFS.exists(filePath).then((exists) => {
      if (exists) {
        RNFS.unlink(filePath)
          .then(() => console.log('Old file deleted'))
          .catch((err) => console.log(err));
      }
    });
  }, []);

  useEffect(() => {
    _getPdf();
  }, [url]);

  useEffect(() => {
    if(!isPdfLoad) {
      const docs = RNFS.DocumentDirectoryPath + '/' + getPdfName();
     // const newUri = `${docs},${new Date().getTime()}`;
     console.log("docs===========", docs);
      setDocument(docs);
    }
  },[url, isPdfLoad]);

  // const _showAllCreditUsed = () => {
  //   Alert.alert('All credits used. Please subscribe.');
  // };

  // const confirmDownload = () => {
  //   if (balance?.is_unlimited) {
  //     _download();
  //   } else {
  //     let val =
  //       balance?.num_of_downloads_left + '/' + balance?.num_of_downloads;
  //     Alert.alert(
  //       'Confirm Donwload ?',
  //       `This will cost you 1 download credit from ${val}`,
  //       [
  //         {
  //           text: 'Cancel',
  //           onPress: () => console.log('Cancel Pressed'),
  //           style: 'cancel',
  //         },
  //         {
  //           text: 'OK',
  //           onPress: () =>
  //             balance?.num_of_downloads_left > 0
  //               ? _download()
  //               : _showAllCreditUsed(),
  //         },
  //       ],
  //     );
  //   }
  // };

  const _download = async() => {
    setLoading(true);
    if (url) {
      const filePath =
      Platform.OS === 'android'
        ? `${RNFS.DocumentDirectoryPath}/${getPdfName()}`
        : `${RNFS.DocumentDirectoryPath}/${getPdfName()}`;
      if (Platform.OS === 'android') {
        const sdkInt = Platform.constants.Release; // string, e.g., "12"
        const sdkNum = parseInt(sdkInt, 10);

        if (sdkNum < 11) {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
            {
              title: 'Storage Permission Required',
              message: 'App needs access to download the file',
              buttonPositive: 'OK',
            },
          );

          if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            setLoading(false);
            Alert.alert('Permission Denied');
            return;
          }
        }
      }
      RNFS.downloadFile({
        fromUrl: url,
        toFile: filePath,
      }).promise.then(r => {
        let path = `${RNFS.DocumentDirectoryPath}/${getPdfName()}`;
        setLoading(false);
        let downloadItenary = {
          title: title,
          image: image,
          filePath: path,
          url: url,
        };
        let list = [...itenaryList, downloadItenary];
        setItenaryList(list);
        Alert.alert('Download completed');
      });
    } else {
      setLoading(false);
      Alert.alert('Itinerary not availble for download');
    }
  };

  const _getPdf = () => {
    if (url) {
      RNFS.downloadFile({
        fromUrl: url,
        toFile: `${RNFS.DocumentDirectoryPath}/${getPdfName()}`,
      }).promise.then(r => {
        setPdfLoad(false);
      });
    } else {
      Alert.alert('No PDF Available');
    }
  };

  if (isPdfLoad) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color="#7FB7C4" />
        <Text style={{marginTop: 10, color: '#000'}}>Please Wait...</Text>
      </View>
    );
  }


  const _shareFile = async () => {
    try {
      const filePath = `${RNFS.DocumentDirectoryPath}/${getPdfName()}`;
      const fileExists = await RNFS.exists(filePath);
  
      if (!fileExists) {
        Alert.alert('File Not Found', 'Please download the file first.');
        return;
      }
      const stats = await RNFS.stat(filePath);
      console.log("stats==================", stats);
      const shareOptions = {
        title: 'Share PDF',
        url: Platform.OS === 'android' ? `file://${stats.path}` : filePath,
        type: 'application/pdf',
        failOnCancel: false,
      };
  
      await Share.open(shareOptions);
    } catch (error) {
      console.error('Share error:', error);
      Alert.alert('Share Failed', 'An error occurred while sharing the file.');
    }
  };

  
  console.log("document in===",getPdfName(), '========', document);
  const loadInBrowser = uri => {
    Linking.openURL(uri).catch(err => console.error("Couldn't load page", err));
  };
  return (
    <View style={styles.containerView}>
      <View
        style={{
          flex: 0.2,
          width: '100%',
          alignItems: 'center',
          marginBottom: 30,
          zIndex: 1,
        }}>
        <Header
          isBack={true}
          isRightChild={true}
          onDownloadPress={_download}
          loading={isLoading}
          shareFile={_shareFile}
        />
      </View>
      <Pdf
        source={{uri: document}}
        enableAnnotationRendering={true}
        cache={false}
        onLoadComplete={(numberOfPages, filePath) => {
          console.log(`Number of pages: ${numberOfPages}`, filePath);
        }}
        onPageChanged={(page, numberOfPages) => {
          console.log(`Current page: ${page}`);
        }}
        onError={error => {
          console.log("herre error in pdf", error);
        }}
        onPressLink={uri => {
          loadInBrowser(uri);
          console.log(`Link pressed: ${uri}`);
        }}
        style={styles.pdfStyle}
      />
    </View>
  );
};
