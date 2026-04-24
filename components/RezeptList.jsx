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
import {deleteRezept, updateCHECKED} from './RezeptDB';
import {useNavigation} from '@react-navigation/native';

const RezeptItem = ({item, onToggle, onDelete}) => {
  const navigation = useNavigation();
  return (
    <View>
      <TouchableWithoutFeedback
        onPress={() =>
          navigation.navigate('Rezept Updaten', {rezeptID: item.ID})
        }>
        <View
          style={{
            backgroundColor: '#1e90ff',
            borderRadius: 6,
            paddingHorizontal: 6,
            paddingVertical: 0,
            marginBottom: 4,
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
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <IconButton
              style={{marginLeft: 10}}
              icon="trash-can"
              iconColor="#fff"
              onPress={() => deleteRezept(item.ID)}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default RezeptItem;
