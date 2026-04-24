/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  StyleSheet,
  Button,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import Modal from 'react-native-modal';
//import {useNavigation} from "@react-navigation/native";//wenn useNavigation -->in allen componenten nicht nur Screencomponenten
import {IconButton, Snackbar} from 'react-native-paper';
import {Dropdown} from 'react-native-element-dropdown';
import React, {useCallback, useEffect, useState, createRef} from 'react';
import {useNavigation} from '@react-navigation/native';
import SQLite from 'react-native-sqlite-storage';
import EinkaufsArtikel from '../components/EinkaufszettelList';
import {
  createTable,
  setData,
  getData,
  deleteArtikelFromEinkaufszettel,
  deleteGecheckteArtikelFromEinkaufsliste,
  updateCHECKED,
} from '../components/EinkaufszettelDB';
import {BlurView} from '@react-native-community/blur';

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

const Einkaufszettel = () => {
  const [einkaufszettelArtikel, setEinkaufszettelartikel] = useState([]);
  const [artikel, setArtikel] = useState([]);
  const [selectedArtikelID, setSelectedArtikelID] = useState('');
  const [selectedArtikelName, setSelectedArtikelName] = useState('');
  const [isFocus, setIsFocus] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM einkaufszettel ORDER BY isCompleted ASC;',
          [],
          (_tx, results) => {
            const rows = results.rows.raw();
            setEinkaufszettelartikel(rows);
          },
          (tx, error) => {
            console.error(
              'Error fetching einkaufsartikel from database:',
              error,
            );
          },
        );
      });
    }, 1000);

    // Stoppe das Intervall, wenn die Komponente demontiert wird
    return () => clearInterval(intervalId);
  }, [setEinkaufszettelartikel]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM artikel;',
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

  const navigation = useNavigation();

  const renderItem = ({item}) => <EinkaufsArtikel item={item} />;

  //Popup
  const [show, setShow] = useState(false);

  const handleAddArtikel = () => {
    setData(selectedArtikelID, 0);
  };

  return (
    <>
      <View style={{flex: 1}}>
        <View
          flexDirection="row"
          style={{
            flex: 1,
            margin: 20,
            alignContent: 'center',
            justifyContent: 'center',
          }}>
          <Text style={styles.text}>Einkaufszettel </Text>
          <IconButton
            icon="trash-can"
            size={20}
            style={{flex: 1, position: 'relative', backgroundColor: '#f7163f'}}
            onPress={() => deleteGecheckteArtikelFromEinkaufsliste()}
          />
        </View>
        <View style={{flex: 16}}>
          <FlatList
            style={{marginTop: '2%', width: '90%', alignSelf: 'center'}}
            data={einkaufszettelArtikel}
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
      </View>
      <View>
        <Modal
          visible={show}
          transparent={true}
          animationType="slide"
          onSwipeComplete={() => setShow(false)}>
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
            <Dropdown
              onChangeText={text => console.log(text)}
              style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
              itemTextStyle={styles.itemTextStyle}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              search
              data={artikel
                .map(Artikel => ({
                  label: Artikel.Name,
                  value: Artikel.ID,
                }))
                .reverse()}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? 'Artikel hinzufügen' : '...'}
              searchPlaceholder="Suche..."
              value={selectedArtikelID}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setSelectedArtikelID(item.value);
                setSelectedArtikelName(item.label);
                setIsFocus(false);
              }}
            />
            <View style={{flex: 3}} flexDirection="row">
              <TouchableOpacity
                style={{
                  flex: 1,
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
                  handleAddArtikel();
                }}>
                <Text
                  style={{
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: 17,
                    marginTop: 5,
                  }}>
                  Speichern
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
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
                onPress={() => setShow(false)}>
                <Text
                  style={{
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: 17,
                    marginTop: 5,
                  }}>
                  Abbrechen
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
    backgroundColor: '#533483',
    justifyContent: 'center',
    alignContent: 'center',
    color: '#000000',
  },
  modal: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '40%',
    borderRadius: 20,
    backgroundColor: '#e4e6e5',
    padding: 15,
    margin: 15,
  },
  text: {
    flex: 9,
    color: '#333333',
    fontSize: 25,
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconbutton: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    backgroundColor: '#f7163f',
  },
  itemTextStyle: {
    color: '#000000',
  },
  dropdown: {
    flex: 1,
    // borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#000000',
    paddingHorizontal: 8,
    marginBottom: 70,
    color: '#000000',
    textColor: '#000000',
    alignItems: 'center',
  },
  icon: {
    marginRight: 5,
    color: '#000000',
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
    color: '#000000',
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#000000',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: '#000000',
  },
  iconStyle: {
    width: 20,
    height: 20,
    color: '#000000',
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    color: '#000000',
  },
});

export default Einkaufszettel;
