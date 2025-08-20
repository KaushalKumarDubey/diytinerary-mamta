import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import OrderItemCard from '../../components/OrderItemCard';
import styles from './styles';
import { GetOrders } from './api/getOrders';
import { useStore } from '../../hooks/useStore';
import { GetInvoice } from './api/getInvoice';
import Icon from 'react-native-vector-icons/Ionicons'; // or any icon library
import { Header } from '../../components/Header';

export const OrderListScreen = () => {
  const [orders, setOrders] = useState([]);
  const navigation = useNavigation();
  const {authToken, setAuthToken} = useStore();
  const [downloadingInvoiceId, setDownloadingInvoiceId] = useState(null);

  useEffect(() => {
    _getOrders();
  }, []);

  const _getOrders = async () => {
    try {
      const responseData = await GetOrders(authToken);
      if (responseData.statusCode === 200 || responseData.statusCode === 201) {
        console.log('responseData in get orders api========', responseData);
        const successfulOrders = responseData?.data?.filter(order => order.status === 'SUCCESS');
        setOrders(successfulOrders);
      } else if (responseData.statusCode === 401) {
        setAuthToken(null);
        navigation.navigate('LogIn');
      }
    } catch (e) {
      console.log('Error', e);
    }
  };

  

  const handleView = (itinairies) => {
    navigation.navigate('PdfView', {
      showDownload: true,
      itinaryUrl: itinairies?.itinary_url,
      title: itinairies?.title,
      image: itinairies?.image_src,
      //balance: balance,
    });
  };

  const handleInvoice = async (orderId) => {
    console.log("handle invoice called=====================", orderId, authToken);
    try {
      setDownloadingInvoiceId(orderId);
      const responseData = await GetInvoice(authToken, orderId);
      if (responseData.statusCode === 200 || responseData.statusCode === 201) {
        console.log('responseData in get invoice api========', responseData);
       
        navigation.navigate('InvoiceView', {
          invoiceUrl: responseData?.data?.url,
        });
      } else if (responseData.statusCode === 401) {
        setAuthToken(null);
        navigation.navigate('LogIn');
      }
    } catch (e) {
      console.log('Error', e);
    }finally {
      setDownloadingInvoiceId(null); // Stop loading
    }
  };
  

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>

        <Header
          isBack={true}
          isRightChild={false}
        />
        
      </View>
      <View style={{flex: 0.8}}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <OrderItemCard item={item} 
            onView={handleView} 
            viewInvoice={handleInvoice}
            isLoadingInvoice={downloadingInvoiceId === item.id}
          />
        )}
      />
      </View>
    </View>
  );
};

//export default OrderListScreen;
