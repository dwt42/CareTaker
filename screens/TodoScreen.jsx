/* eslint-disable react-native/no-inline-styles */
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import {IconButton, Checkbox} from 'react-native-paper';
import Fallback from './Fallback';
import 'react-native-gesture-handler';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import SQLite from 'react-native-sqlite-storage';
import TodoItem from '../components/TodoList';
import {red} from 'react-native-reanimated/lib/typescript/reanimated2/Colors';
import {createTable} from '../components/TodoDB';
import Modal from 'react-native-modal';

const db = SQLite.openDatabase(
  {
    name: 'MainDB',
    location: 'default',
  },
  () => {},
  error => {
    console.log(error);
  },
);

const TodoScreen = () => {
  // Init local states
  const [todos, setTodos] = useState([]);
  const [sortMeth, setSortMeth] = useState('sort');

  const SQLAbfragen = useCallback(() => {
    if (sortMeth === 'sort') {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM todos ORDER BY ID DESC;',
          [],
          (_tx, results) => {
            const rows = results.rows.raw();
            setTodos(rows);
          },
          (tx, error) => {
            console.error('Error fetching todos from database:', error);
          },
        );
      });
    } else if (sortMeth === 'sort-alphabetical-ascending') {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT ID, Name, isCompleted, Date FROM todos ORDER BY Name ASC;',
          [],
          (_tx, results) => {
            const rows = results.rows.raw();
            setTodos(rows);
          },
          (tx, error) => {
            console.error('Error fetching todos from database:', error);
          },
        );
      });
    } else if (sortMeth === 'sort-bool-ascending-variant') {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT ID, Name, isCompleted, Date FROM todos ORDER BY isCompleted ASC;',
          [],
          (_tx, results) => {
            const rows = results.rows.raw();
            setTodos(rows);
          },
          (tx, error) => {
            console.error('Error fetching todos from database:', error);
          },
        );
      });
    } else if (sortMeth === 'sort-calendar-ascending') {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT ID, Name, isCompleted, Date FROM todos ORDER BY Date ASC;',
          [],
          (_tx, results) => {
            const rows = results.rows.raw();
            setTodos(rows);
          },
          (tx, error) => {
            console.error('Error fetching todos from database:', error);
          },
        );
      });
    }
  }, [sortMeth]);

  useFocusEffect(
    useCallback(() => {
      const loadTodos = () => {
        SQLAbfragen();
      };
      loadTodos();
    }, [SQLAbfragen]),
  );

  // useEffect(() => {
  //   SQLAbfragen();
  // }, [sortMeth, todos, SQLAbfragen]);
  const TodoUpdate = () => {
    SQLAbfragen();
  };

  // const [todoList, setTodoList] = useState([]);
  const [editedTodo, setEditedTodo] = useState(null);
  const navigation = useNavigation();
  const [isModalVisible, setModalVisible] = useState(false);

  const renderItem = ({item}) => (
    <TodoItem item={item} onDelete={TodoUpdate} onToggle={TodoUpdate} />
  );

  return (
    <>
      <View style={{flex: 1}}>
        <View
          style={{
            height: '7%',
            justifyContent: 'center',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontSize: 22,
              fontWeight: 'bold',
              marginRight: 90,
              marginLeft: 20,
              color: '#333333',
            }}>
            Todos sortieren
          </Text>
          <IconButton
            icon={sortMeth}
            size={40}
            onPress={() => setModalVisible(true)}
          />
        </View>

        <FlatList
          style={{marginTop: '2%', width: '97%', alignSelf: 'center'}}
          data={todos}
          renderItem={renderItem}
          keyExtractor={item => item.ID}
        />
        <IconButton
          icon="plus"
          size={42}
          onPress={() => navigation.navigate('Todo Hinzufügen')}
          style={{
            backgroundColor: '#f7163f',
            alignSelf: 'flex-end',
            position: 'absolute',
            bottom: 14,
            right: 14,
          }}
        />
        <Modal
          visible={isModalVisible}
          transparent={true}
          animationType="slide"
          onSwipeComplete={() => setModalVisible(false)}>
          <View style={styles.modal}>
            <Text
              style={{
                flex: 1,
                fontSize: 18,
                fontWeight: 'bold',
                marginBottom: 30,
                marginTop: 10,
                color: '#333333',
              }}>
              Todos sortieren
            </Text>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-around'}}>
              <IconButton
                icon="sort"
                size={40}
                onPress={() => setSortMeth('sort')}
              />
              <IconButton
                icon="sort-alphabetical-ascending"
                size={40}
                onPress={() => setSortMeth('sort-alphabetical-ascending')}
              />
              <IconButton
                icon="sort-bool-ascending-variant"
                size={40}
                onPress={() => setSortMeth('sort-bool-ascending-variant')}
              />
              <IconButton
                icon="sort-calendar-ascending"
                size={40}
                onPress={() => setSortMeth('sort-calendar-ascending')}
              />
            </View>
            <View
              style={{
                flex: 3,
                flexDirection: 'row',
                justifyContent: 'flex-end',
                alignItems: 'flex-end',
              }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: '#000',
                  borderWidth: 2,
                  borderRadius: 6,
                  paddingVertical: 1,
                  paddingHorizontal: 16,
                  marginHorizontal: 56,
                  shadowColor: '#000',
                  shadowOffset: {width: 0, height: 2},
                  shadowOpacity: 0.8,
                  shadowRadius: 3,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center', // Hier wird die vertikale Ausrichtung zentriert
                }}
                onPress={() => setModalVisible(false)}>
                <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 15}}>
                  Ok
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: '15e4ef',
  },
  modal: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '30%',
    borderRadius: 20,
    backgroundColor: '#b3daff',
    padding: 15,
    margin: 15,
  },
});

export default TodoScreen;
