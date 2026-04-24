/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  StyleSheet,
  Button,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import React, {useCallback, useState, useEffect} from 'react';
//import {useNavigation} from "@react-navigation/native";//wenn useNavigation -->in allen componenten nicht nur Screencomponenten
import {IconButton} from 'react-native-paper';
import {
  getData,
  setData,
  getRezept,
  UpdateRezept,
} from '../components/RezeptDB';

export default function Kochansicht({route, navigation}) {
  const [rezeptName, setRezeptName] = useState('');
  const [rezeptDescription, setRezeptDescription] = useState('');
  const [rezeptZutaten, setRezeptZutaten] = useState('');

  //get data into screen
  const {rezeptID} = route.params;
  useEffect(() => {
    const fetchTodoData = async () => {
      const array = await getRezept(rezeptID);
      console.log('fetch function: ' + array[2]);
      setRezeptName(array[0]);
      setRezeptDescription(array[1]);
      setRezeptZutaten(array[2]);
    };
    fetchTodoData();
  }, [rezeptID]);

  return (
    <View>
      <View style={{marginHorizontal: 15, marginVertical: 15}}>
        <View style={{backgroundColor: '#B0E2FF', borderRadius: 6}}>
          <Text style={styles.ueberschrift}>{rezeptName}</Text>
        </View>
        <ScrollView
          contentContainerStyle={{flexGrow: 1, paddingBottom: 500}}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.unterueberschrift}>Zutaten</Text>
          <Text style={{color: '#333333', marginLeft: 10, fontSize: 16}}>
            {rezeptZutaten}
          </Text>
          <Text style={[styles.unterueberschrift, {marginBottom: 10}]}>
            Beschreibung
          </Text>
          <Text style={{color: '#333333', marginLeft: 10, fontSize: 15}}>
            {rezeptDescription}
          </Text>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  textinput: {
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 6,
  },
  button: {
    margin: 20,
  },
  ueberschrift: {
    color: '#333333',
    fontSize: 25,
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: 10,
    paddingLeft: 10,
  },
  unterueberschrift: {
    color: '#333333',
    fontSize: 22,
    fontWeight: 'bold',
    alignItems: 'center',
    marginTop: 10,
  },
  iconbutton: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    backgroundColor: '#f7163f',
  },
});
