/* eslint-disable react-native/no-inline-styles */
// TodoItem.js

import {
  Button,
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import {IconButton, Checkbox} from 'react-native-paper';
import {TouchableOpacity} from 'react-native-gesture-handler';
import React, {useState, useEffect} from 'react';
import {setData, getData, deleteKochen, getRezeptNameByID} from './KochenDB';
import {useNavigation} from '@react-navigation/native';

const KochRezept = ({item, onToggle, onDelete}) => {
  const [rezeptName, setRezeptName] = useState('');
  getRezeptNameByID(item.RezeptID, name => {
    setRezeptName(name);
  });
  const handleDelete = () => {
    deleteKochen(item.ID);
    onDelete(); // Aufrufen des onDelete-Callbacks
  };
  const navigation = useNavigation();
  return (
    <View>
      <TouchableWithoutFeedback
        onPress={() =>
          navigation.navigate('Kochansicht', {rezeptID: item.RezeptID})
        }>
        <View
          style={{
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
            backgroundColor: '#1e90ff',
          }}>
          <View
            style={{
              flex: 6,
              flexDirection: 'row',
              alignItems: 'center',
              width: '70%',
            }}>
            <Text
              style={{
                color: '#333333',
                flex: 2,
                fontSize: 14,
                position: 'relative',
                padding: 10,
                marginBottom: 1,
                width: '100%',
                fontWeight: 'bold',
              }}>
              {item.Date}
            </Text>
            <Text
              style={{
                color: '#333333',
                flex: 4,
                fontSize: 19,
                fontWeight: 'bold',
                paddingLeft: 20,
              }}>
              {rezeptName}
            </Text>
          </View>
          <View style={{flex: 1, flexDirection: 'row', alignItems: 'center'}}>
            <IconButton
              style={{marginLeft: 10}}
              icon="trash-can"
              iconColor="#fff"
              onPress={() => handleDelete()}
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

export default KochRezept;
