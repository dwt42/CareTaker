/* eslint-disable react-native/no-inline-styles */
import Todo from '../components/Todo';

import {Text, TextInput, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {IconButton, Checkbox, Button} from 'react-native-paper';
import {db, getData, setData} from '../components/TodoDB';

const EditTodoScreen = () => {
  const [todoTitle, setTodoTitle] = useState('');

  const handleEditTodod = () => {
    setData(todoTitle);
    getData();

    setTodoTitle('');
  };

  return (
    <View>
      <View style={{marginHorizontal: 16, marginTop: 40}}>
        <TextInput
          style={{
            borderWidth: 2,
            borderColor: '#000',
            borderRadius: 6,
            paddingVertical: 8,
            marginTop: -20,
            marginBottom: 20,
            paddingHorizontal: 16,
          }}
          placeholder="Todo title"
          value={todoTitle}
          onChangeText={userText => setTodoTitle(userText)}
        />
      </View>
      <View style={{marginHorizontal: 16}}>
        <TouchableOpacity
          style={{
            backgroundColor: '#000',
            borderWidth: 2,
            borderRadius: 6,
            paddingVertical: 12,
            marginVertical: 34,
            alignItems: 'center',
            shadowColor: '#000',
            paddingHorizontal: 16,
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.8,
            shadowRadius: 3,
          }}
          onPress={() => handleEditTodod()}>
          <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 20}}>
            Add
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default EditTodoScreen;
