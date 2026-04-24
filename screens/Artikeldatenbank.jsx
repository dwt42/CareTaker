/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  StyleSheet,
  Button,
  FlatList,
  ScrollView,
  Modal,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
//import {useNavigation} from "@react-navigation/native";//wenn useNavigation -->in allen componenten nicht nur Screencomponenten
import {IconButton} from 'react-native-paper';
import SQLite from 'react-native-sqlite-storage';
import React, {useState, useEffect, useCallback} from 'react';
import ArtikelItem from '../components/ArtikelList';
import {getData, createTable, setData} from '../components/ArtikelDB';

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
  const [artikel, setArtikel] = useState([]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM artikel ORDER BY ID Desc;',
          [],
          (_tx, results) => {
            const rows = results.rows.raw();
            setArtikel(rows);
          },
          (tx, error) => {
            console.error('Error fetching artikel from database:', error);
          },
        );
      });
    }, 1000);

    // Stoppe das Intervall, wenn die Komponente demontiert wird
    return () => clearInterval(intervalId);
  }, [setArtikel]);

  const renderItem = ({item}) => <ArtikelItem item={item} />;

  //Popup
  const [artikelName, setArtikelName] = useState('');
  const [artikelMenge, setArtikelMenge] = useState('');
  const [artikelEinheit, setArtikelEinheit] = useState('');
  const [show, setShow] = useState(false);

  const handleSpeichern = () => {
    // DB add artikel
    setData(artikelName, artikelMenge, artikelEinheit);
    setArtikelName('');
    setArtikelMenge('');
    setArtikelEinheit('');
  };

  const handleAbbrechen = () => {
    setArtikelName('');
    setArtikelMenge('');
    setArtikelEinheit('');
  };

  return (
    <>
      <View style={{flex: 1}}>
        <FlatList
          style={{marginTop: '2%', width: '97%', alignSelf: 'center'}}
          data={artikel}
          renderItem={renderItem}
          keyExtractor={item => item.ID}
        />
        <IconButton
          icon="plus"
          size={42}
          onPress={() => setShow(true)}
          style={{
            backgroundColor: '#f7163f',
            alignSelf: 'flex-end',
            position: 'absolute',
            bottom: 14,
            right: 14,
          }}
        />
      </View>
      <View>
        <Modal
          visible={show}
          transparent={true}
          animationType="slide"
          onSwipeComplete={() => setShow(false)}>
          <KeyboardAvoidingView behavior={'padding'}>
            <View style={styles.modal}>
              <Text
                style={{
                  flex: 1,
                  color: '#333333',
                  fontSize: 28,
                  fontWeight: 'bold',
                  margin: 30,
                  marginBottom: 10,
                }}>
                Artikel Hinzufügen
              </Text>
              <View flexDirection="row" style={styles.line}>
                <Text style={styles.text}>Artikelname: </Text>
                <TextInput
                  style={styles.textinput}
                  placeholder="Artikelname"
                  placeholderTextColor="#333333"
                  value={artikelName}
                  onChangeText={userText => setArtikelName(userText)}
                />
              </View>
              <View flexDirection="row" style={styles.line}>
                <Text style={styles.text2}>Menge: </Text>
                <TextInput
                  style={styles.textinput}
                  placeholder="Menge"
                  placeholderTextColor="#333333"
                  value={artikelMenge}
                  onChangeText={userText => setArtikelMenge(userText)}
                />
                <Text style={[styles.text, {fontSize: 12}]}> *optional</Text>
              </View>
              <View flexDirection="row" style={styles.line}>
                <Text style={styles.text2}>Einheit: </Text>
                <TextInput
                  style={styles.textinput}
                  placeholder="g/l/Stück/..."
                  placeholderTextColor="#333333"
                  value={artikelEinheit}
                  onChangeText={userText => setArtikelEinheit(userText)}
                />
                <Text style={[styles.text, {fontSize: 12}]}> *optional</Text>
              </View>
              <View style={{flex: 3}} flexDirection="row">
                <TouchableOpacity
                  style={{
                    flex: 1,
                    height: 50,
                    backgroundColor: '#000',
                    borderWidth: 2,
                    borderRadius: 6,
                    paddingVertical: 1,
                    marginVertical: 34,
                    alignItems: 'center',
                    shadowColor: '#000',
                    paddingHorizontal: 16,
                    marginHorizontal: 16,
                    shadowOffset: {width: 0, height: 2},
                    shadowOpacity: 0.8,
                    shadowRadius: 3,
                  }}
                  onPress={() => {
                    setShow(false);
                    handleSpeichern();
                  }}>
                  <Text
                    style={{
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: 17,
                      marginTop: 9,
                    }}>
                    Speichern
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    flex: 1,
                    height: 50,
                    backgroundColor: '#000',
                    borderWidth: 2,
                    borderRadius: 6,
                    paddingVertical: 1,
                    marginVertical: 34,
                    alignItems: 'center',
                    shadowColor: '#000',
                    paddingHorizontal: 16,
                    marginHorizontal: 16,
                    shadowOffset: {width: 0, height: 2},
                    shadowOpacity: 0.8,
                    shadowRadius: 3,
                  }}
                  onPress={() => {
                    setShow(false);
                    handleAbbrechen();
                  }}>
                  <Text
                    style={{
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: 17,
                      marginTop: 9,
                    }}>
                    Abbrechen
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    flex: 1,
    width: '90%',
    //borderWidth: 1,
    justifyContent: 'flex',
    margin: 5,
  },
  text: {
    flex: 1,
    color: '#333333',
    fontSize: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text2: {
    flex: 2,
    color: '#333333',
    fontSize: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textinput: {
    flex: 1,
    color: '#333333',
    height: 45,
    marginTop: -4,
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 6,
  },
  modal: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '75%',
    borderRadius: 20,
    backgroundColor: '#e4e6e5',
    padding: 15,
    margin: 15,
    marginTop: '25%',
  },
});
