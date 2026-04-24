/* eslint-disable react-native/no-inline-styles */
import {
  Button,
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import {IconButton, Checkbox} from 'react-native-paper';
import React from 'react';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {deleteArtikel, updateCHECKED} from './ArtikelDB';
import {useNavigation} from '@react-navigation/native';

const ArtikelItem = ({item, onToggle, onDelete}) => {
  const navigation = useNavigation();
  return (
    <View>
      <TouchableWithoutFeedback>
        <View
          style={{
            backgroundColor: '#1e90ff',
            borderRadius: 6,
            paddingHorizontal: 6,
            paddingVertical: 0,
            marginBottom: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            shadowColor: '#000',
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.8,
            shadowRadius: 3,
            width: '100%',
            alignSelf: 'center',
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              width: '70%',
            }}>
            <Text style={{color: '#333333', fontSize: 16, fontWeight: 'bold'}}>
              {item.Name}{' '}
            </Text>
            <Text style={{color: '#333333', fontSize: 16, fontWeight: 'bold'}}>
              {item.Menge}{' '}
            </Text>
            <Text style={{color: '#333333', fontSize: 16, fontWeight: 'bold'}}>
              {item.Einheit}
            </Text>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <IconButton
              style={{marginLeft: 10}}
              icon="trash-can"
              iconColor="#fff"
              onPress={() => deleteArtikel(item.ID)}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
});

export default ArtikelItem;
