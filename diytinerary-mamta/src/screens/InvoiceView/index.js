import React, {useEffect, useRef, useState} from 'react';
import {ActivityIndicator, Linking, View, Text} from 'react-native';
import {Header} from '../../components/Header';
import styles from './styles';
import RNFS from 'react-native-fs';
import Pdf from 'react-native-pdf';

import {Alert} from 'react-native';

export const InvoiceView = ({route}) => {
  const [isLoading, setLoading] = useState(false);
  const [isPdfLoad, setPdfLoad] = useState(true);
  const [document, setDocument] = useState(null);
  //const showDownload = route?.params?.showDownload;
  const url = route?.params?.invoiceUrl;

  console.log("url===============", url);
    const getPdfName = () => {
        if (url) {
        const fileNameWithParams = url.split('/').pop(); // invoice_10379.pdf?...
        return fileNameWithParams.split('?')[0]; // Only invoice_10379.pdf
        }
        return 'invoice.pdf';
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

//   useEffect(() => {
//     if(!isPdfLoad) {
//       const docs = RNFS.DocumentDirectoryPath + '/' + getPdfName();
//      // const newUri = `${docs},${new Date().getTime()}`;
//       setDocument(docs);
//     }
//   },[url, isPdfLoad]);


  

  const _download = () => {
    setLoading(true);
    if (url) {
      RNFS.downloadFile({
        fromUrl: url,
        toFile: `${RNFS.DocumentDirectoryPath}/${getPdfName()}`,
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
      Alert.alert('Invoice not availble for download');
    }
  };

  const _getPdf = async () => {
    if (url) {
      const fileName = getPdfName();
      const localPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;
      try {
        await RNFS.downloadFile({
          fromUrl: url,
          toFile: localPath,
        }).promise;
  
        setDocument(localPath);   // ✅ Only set after download completes
        setPdfLoad(false);
      } catch (err) {
        Alert.alert('Failed to download PDF');
        console.log('PDF download error:', err);
      }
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
