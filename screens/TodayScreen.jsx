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
import {
  Platform,
  setData,
  getData,
  deleteKochen,
  getRezeptNameByID,
} from '../components/KochenDB';
import KochRezept from '../components/KochenList';
import RezeptUpdate from './UpdateRezeptScreen';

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

const TodayScreen = () => {
  let a = new Date();
  const year = a.getFullYear();
  const month = (a.getMonth() + 1).toString().padStart(2, '0'); // Monate im Date-Objekt beginnen bei 0
  const day = a.getDate().toString().padStart(2, '0');
  const newDate = `${year}-${month}-${day}`;
  const dateToday = newDate;
  // Init local states
  const [todos, setTodos] = useState([]);
  const [rezepte, setRezepte] = useState([]);
  const TodoUpdate = () => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT ID, Name, isCompleted, Date FROM todos WHERE Date = ?;',
        [dateToday],
        (_tx, results) => {
          const rows = results.rows.raw();
          setTodos(rows);
        },
        (tx, error) => {
          console.error('Error fetching todos from database:', error);
        },
      );
    });
  };

  const RezeptUpdate = () => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM kochen WHERE Date = ?;',
        [dateToday],
        (_tx, results) => {
          const rows = results.rows.raw();
          setRezepte(rows);
        },
        (tx, error) => {
          console.error('Error fetching rezepte from database:', error);
        },
      );
    });
  };

  useFocusEffect(() => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT ID, Name, isCompleted, Date FROM todos WHERE Date = ?;',
        [dateToday],
        (_tx, results) => {
          const rows = results.rows.raw();
          setTodos(rows);
        },
        (tx, error) => {
          console.error('Error fetching todos from database:', error);
        },
      );
    });
  });
  useEffect(() => {
    const intervalId = setInterval(() => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM kochen WHERE Date = ?;',
          [dateToday],
          (_tx, results) => {
            const rows = results.rows.raw();
            setRezepte(rows);
          },
          (tx, error) => {
            console.error('Error fetching rezepte from database:', error);
          },
        );
      });
    }, 1000);

    // Stoppe das Intervall, wenn die Komponente demontiert wird
    return () => clearInterval(intervalId);
  }, [setTodos, setRezepte, dateToday]);

  // const [todoList, setTodoList] = useState([]);
  const [editedTodo, setEditedTodo] = useState(null);
  const navigation = useNavigation();

  const renderItem = ({item}) => (
    <TodoItem item={item} onDelete={TodoUpdate} onToggle={TodoUpdate} />
  );

  const renderRezept = ({item}) => <KochRezept item={item} onDelete={(RezeptUpdate)}/>;

  return (
    <>
      <View style={{flex: 1}}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#333333',
          }}>
          Datum: {dateToday}
        </Text>
        <View
          style={{
            flex: 6,
            marginBottom: 20,
            width: '97%',
            alignSelf: 'center',
          }}>
          <FlatList
            style={{
              marginTop: '2%',
              width: '97%',
              alignSelf: 'center',
            }}
            data={todos}
            renderItem={renderItem}
            keyExtractor={item => item.ID}
          />
        </View>
        <View style={{backgroundColor: '#000', height: 3}} />
        <Text
          style={{
            fontSize: 22,
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#333333',
          }}>
          Rezepte
        </Text>
        <View
          style={{
            flex: 2,
            marginBottom: 20,
            width: '97%',
            alignSelf: 'center',
          }}>
          <FlatList
            style={{
              marginTop: '2%',
              width: '97%',
              alignSelf: 'center',
            }}
            data={rezepte}
            renderItem={renderRezept}
            keyExtractor={item => item.ID}
          />
        </View>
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
});

export default TodayScreen;
