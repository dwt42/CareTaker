/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  StyleSheet,
  Button,
  FlatList,
  ScrollView,
} from 'react-native';
//import {useNavigation} from "@react-navigation/native";//wenn useNavigation -->in allen componenten nicht nur Screencomponenten
import {IconButton} from 'react-native-paper';
import SQLite from 'react-native-sqlite-storage';
import React, {useState, useEffect, useCallback} from 'react';
import {createTable} from '../components/RezeptDB';
import RezeptItem from '../components/RezeptList';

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

export default function Rezepte({navigation}) {
  const [rezepte, setRezepte] = useState([]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM rezepte ORDER BY ID Desc;',
          [],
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
  }, [setRezepte]);

  const renderItem = ({item}) => <RezeptItem item={item} />;

  return (
    <>
      <View style={{flex: 1}}>
        <FlatList
          style={{marginTop: '4%', width: '95%', alignSelf: 'center'}}
          data={rezepte}
          renderItem={renderItem}
          keyExtractor={item => item.ID}
        />
        <IconButton
          icon="plus"
          size={42}
          onPress={() => navigation.navigate('Rezept Hinzufügen')}
          style={{
            backgroundColor: '#f7163f',
            alignSelf: 'flex-end',
            position: 'absolute',
            bottom: 14,
            right: 14,
          }}
        />
      </View>
    </>
  );
}
