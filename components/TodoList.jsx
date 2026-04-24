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
import React from 'react';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {deleteTodo, updateCHECKED} from './TodoDB';
import {useNavigation, NavigationActions} from '@react-navigation/native';

const TodoItem = ({item, onToggle, onDelete}) => {
  const handleCheck = () => {
    updateCHECKED(item.ID, item.isCompleted);
    item.isCompleted ? 0 : 1;
    onToggle(); // Aufrufen des onDelete-Callbacks
  };
  const handleDelete = () => {
    deleteTodo(item.ID);
    onDelete(); // Aufrufen des onDelete-Callbacks
  };
  const navigation = useNavigation();
  return (
    <View>
      <TouchableWithoutFeedback
        onPress={() => navigation.navigate('Todo Updaten', {todoID: item.ID})}>
        <View
          style={{
            backgroundColor: '#1e90ff',
            borderRadius: 6,
            paddingHorizontal: 6,
            paddingVertical: 8,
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
            <Checkbox
              status={item.isCompleted ? 'checked' : 'unchecked'}
              color="red"
              onPress={() => {
                console.log('Checkbox pressed');
                handleCheck();
              }}
            />
            <View>
              <Text
                style={{color: '#333333', fontSize: 16, fontWeight: 'bold'}}>
                {item.Name}
              </Text>
              <Text
                style={{
                  color: '#333333',
                  fontSize: 12,
                  position: 'relative',
                  marginBottom: 1,
                  width: '100%',
                }}>
                {item.Date}
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <IconButton
              style={{marginLeft: 10}}
              icon="trash-can"
              iconColor="#fff"
              onPress={() => {
                handleDelete();
              }}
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

export default TodoItem;
