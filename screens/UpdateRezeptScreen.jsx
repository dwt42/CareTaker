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

export default function RezeptUpdate({route, navigation}) {
  const [rezeptName, setRezeptName] = useState('');
  const [rezeptDescription, setRezeptDescription] = useState('');
  const [rezeptZutaten, setRezeptZutaten] = useState('');
  //const navigation = useNavigation();
  const handleSpeichern = () => {
    // DB add rezept
    UpdateRezept(rezeptID, rezeptName, rezeptDescription, rezeptZutaten);
    setRezeptName('');
    setRezeptDescription('');
    setRezeptZutaten('');
    navigation.navigate('Rezeptdatenbank');
  };

  const handleAbbrechen = () => {
    setRezeptName('');
    setRezeptDescription('');
    setRezeptZutaten('');
    navigation.navigate('Rezeptdatenbank');
  };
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
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{marginHorizontal: 16, marginTop: 40}}>
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: '#000',
              borderRadius: 6,
              paddingVertical: 8,
              marginTop: -20,
              marginBottom: 20,
              paddingHorizontal: 16,
              color: '#000000',
            }}
            placeholder="Rezept-Name"
            placeholderTextColor="#a3a3a3"
            value={rezeptName}
            onChangeText={userText => setRezeptName(userText)}
          />
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: '#000',
              borderRadius: 6,
              paddingVertical: 8,
              marginTop: 0,
              marginBottom: 20,
              paddingHorizontal: 16,
              color: '#000000',
              textAlignVertical: 'top',
            }}
            placeholder="Beschreibung"
            placeholderTextColor={'#000000'}
            multiline={true}
            numberOfLines={17}
            value={rezeptDescription}
            onChangeText={userText => setRezeptDescription(userText)}
          />
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: '#000',
              borderRadius: 6,
              paddingVertical: 8,
              marginTop: 0,
              marginBottom: 20,
              paddingHorizontal: 16,
              color: '#000000',
              textAlignVertical: 'top',
            }}
            placeholder="Zutaten"
            placeholderTextColor={'#000000'}
            multiline={true}
            numberOfLines={12}
            value={rezeptZutaten}
            onChangeText={userText => setRezeptZutaten(userText)}
          />
        </View>
        <View flexDirection="row">
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: '#000',
              borderWidth: 2,
              borderRadius: 6,
              paddingVertical: 12,
              marginVertical: 34,
              alignItems: 'center',
              shadowColor: '#000',
              paddingHorizontal: 16,
              marginHorizontal: 16,
              shadowOffset: {width: 0, height: 2},
              shadowOpacity: 0.8,
              shadowRadius: 3,
            }}
            onPress={() => handleSpeichern()}>
            <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 20}}>
              Speichern
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: '#000',
              borderWidth: 2,
              borderRadius: 6,
              paddingVertical: 12,
              marginVertical: 34,
              alignItems: 'center',
              shadowColor: '#000',
              paddingHorizontal: 16,
              marginHorizontal: 16,
              shadowOffset: {width: 0, height: 2},
              shadowOpacity: 0.8,
              shadowRadius: 3,
            }}
            onPress={() => handleAbbrechen()}>
            <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 20}}>
              Abbrechen
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  iconbutton: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    backgroundColor: '#f7163f',
  },
});
