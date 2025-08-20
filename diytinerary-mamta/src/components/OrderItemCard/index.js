import React from 'react';
import { View, Image, Text, TouchableOpacity, Pressable } from 'react-native';
import styles from './styles';
import moment from 'moment';

const OrderItemCard = ({ item, onView, viewInvoice, isLoadingInvoice }) => {
    const formattedDate = moment(item?.created_at).format('DD MMM, YYYY');

  return (
    // <View style={styles.card}>
    //   <View style={styles.imgContainer}>
    //   <Image source={{uri: item?.itinairies?.image_src}} style={styles.placeImg} />
    //   <Text style={styles.title}>{item?.itinairies?.title}</Text>
    //   </View>
    //   <Text style={styles.subtitle}>📅 {item.date}   💰 ₹{item.amount}</Text>
    //   <TouchableOpacity
    //     style={styles.button}
    //     onPress={() => onView(item.id)}
    //   >
    //     <Text style={styles.buttonText}>View Itinerary</Text>
    //   </TouchableOpacity>
    // </View>
        <View style={styles.card}>
        <View
          style={styles.rowWrap}
          >
          <Image source={{uri: item?.itinairies?.image_src}} style={styles.placeImg} />
          <View style={{width: '80%'}}>
            <Text style={styles.placeLabel} numberOfLines={2}>
              {item?.itinairies?.title}{' '}
            </Text>
            <View style={styles.bottomRow}>
                {item?.itinairies?.itinary_url ?
                    <Pressable onPress={() => onView(item)}>
                    <Text style={styles.viewLink} onPress={() => onView(item?.itinairies)}>View Itinerary</Text>
                    </Pressable> : null
                }
                <Pressable onPress={() => viewInvoice(item?.order_id)}>
                    <Text style={styles.viewLink}>
                        {isLoadingInvoice ? 'Downloading...' : 'Invoice Download'}
                    </Text>
                </Pressable>
            </View>
          </View>
        </View>
        <View style={styles.bottomRow}>
          <Text style={styles.subtitle}>📅 {formattedDate}</Text>
          <Text style={styles.subtitle}> Price: ₹{item?.amount}</Text>
          <Text style={styles.subtitle}>OrderID: {item?.order_id}</Text>
        </View>

        </View>

  );
};

export default OrderItemCard;
