/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  StyleSheet,
  Button,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import Modal from 'react-native-modal';
//import {useNavigation} from "@react-navigation/native";//wenn useNavigation -->in allen componenten nicht nur Screencomponenten
import {IconButton} from 'react-native-paper';
import {Dropdown} from 'react-native-element-dropdown';
import React, {useCallback, useEffect, useState, createRef} from 'react';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import SQLite from 'react-native-sqlite-storage';
import KochRezept from '../components/KochenList';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  createTable,
  setData,
  getData,
  deleteKochen,
  getRezeptNameByID,
} from '../components/KochenDB';
import {
  getData as getTodoData,
  setData as setTodoData,
} from '../components/TodoDB';
import {showMessage, hideMessage} from 'react-native-flash-message';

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

const Kochen = () => {
  const [kochRezepte, setKochRezepte] = useState([]);
  const [rezepte, setRezepte] = useState([]);
  const [selectedRezeptID, setSelectedRezeptID] = useState('');
  const [selectedRezeptName, setSelectedRezeptName] = useState('');
  const [isFocus, setIsFocus] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const loadTodos = () => {
        db.transaction(tx => {
          tx.executeSql(
            'SELECT * FROM kochen ORDER BY Date ASC;',
            [],
            (_tx, results) => {
              const rows = results.rows.raw();
              setKochRezepte(rows);
            },
            (tx, error) => {
              console.error('Error fetching kochen from database:', error);
            },
          );
        });
        db.transaction(tx => {
          tx.executeSql(
            'SELECT * FROM rezepte;',
            [],
            (_tx, results) => {
              const rows = results.rows.raw();
              setRezepte(rows);
            },
            (tx, error) => {
              console.error('Error fetching Rezepte from database:', error);
            },
          );
        });
      };
      loadTodos();
    }, []),
  );

  const deleteTodos = () => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM kochen ORDER BY Date ASC;',
        [],
        (_tx, results) => {
          const rows = results.rows.raw();
          setKochRezepte(rows);
        },
        (tx, error) => {
          console.error('Error fetching kochen from database:', error);
        },
      );
    });
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM rezepte;',
        [],
        (_tx, results) => {
          const rows = results.rows.raw();
          setRezepte(rows);
        },
        (tx, error) => {
          console.error('Error fetching Rezepte from database:', error);
        },
      );
    });
  };

  const navigation = useNavigation();

  const renderItem = ({item}) => (
    <KochRezept item={item} onDelete={deleteTodos} />
  );

  //Popup
  const [show, setShow] = useState(false);

  const handleAddKochRezept = () => {
    setData(date, selectedRezeptID);
    const description = 'Rezept: ' + selectedRezeptName;
    setTodoData('Kochen', null, null, description, date);
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM kochen ORDER BY Date ASC;',
        [],
        (_tx, results) => {
          const rows = results.rows.raw();
          setKochRezepte(rows);
        },
        (tx, error) => {
          console.error('Error fetching kochen from database:', error);
        },
      );
    });
  };

  //datetimepicker
  let a = new Date();
  const year = a.getFullYear();
  const month = (a.getMonth() + 1).toString().padStart(2, '0'); // Monate im Date-Objekt beginnen bei 0
  const day = a.getDate().toString().padStart(2, '0');
  const newDate = `${year}-${month}-${day}`;
  const [date, setDate] = useState(newDate);
  const [mode, setMode] = useState('date');
  const [datePickerDate, setShowDatePickerDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const onChangeDate = useCallback((event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      // Setze das neue Datum in den State
      const year = selectedDate.getFullYear();
      const month = (selectedDate.getMonth() + 1).toString().padStart(2, '0'); // Monate im Date-Objekt beginnen bei 0
      const day = selectedDate.getDate().toString().padStart(2, '0');

      const newDate = `${year}-${month}-${day}`;

      setDate(newDate);
      console.log(selectedDate);
    }
  }, []);

  const showMode = modeToShow => {
    setShowDatePicker(true);
    setMode(modeToShow);
  };
  //Ende datetimepicker

  return (
    <>
      <View style={{flex: 1}}>
        <View
          flexDirection="row"
          style={{
            flex: 1,
            margin: 20,
            marginBottom: 1,
            alignContent: 'center',
            justifyContent: 'center',
          }}>
          <Text style={styles.text}>Kochplaner </Text>
        </View>
        <View style={{flex: 16}}>
          <FlatList
            style={{marginTop: '2%', width: '90%', alignSelf: 'center'}}
            data={kochRezepte}
            renderItem={renderItem}
            keyExtractor={item => item.ID}
          />
          <IconButton
            icon="plus"
            size={42}
            onPress={() => {
              setShow(true);
              showMessage({
                message: 'Simple message',
                type: 'info',
              });
            }}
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
                fontSize: 26,
                fontWeight: 'bold',
                paddingVertical: 10,
              }}>
              Rezept hinzufügen
            </Text>
            <View style={{flex: 1, paddingVertical: 15}}>
              <TextInput
                // eslint-disable-next-line react-native/no-inline-styles
                style={{
                  //flex: 1,
                  height: 40,
                  width: 250,
                  borderWidth: 1,
                  paddingLeft: 10,
                  paddingRight: 30, // Damit der Text nicht durch das Icon überlappt
                  borderColor: '#000',
                  borderRadius: 6,
                  paddingVertical: 8,
                  paddingHorizontal: 16,
                  color: '#000000',
                }}
                value={date.toLocaleString('de-DE', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                })}
                editable={false}
              />
              <IconButton
                style={{position: 'absolute', right: -4, top: 13}}
                icon="calendar-account-outline"
                size={22}
                onPress={() => showMode('date')}
              />
              {showDatePicker && (
                <DateTimePicker
                  value={datePickerDate}
                  mode={mode}
                  is24Hour={true}
                  display="default"
                  onChange={onChangeDate}
                />
              )}
            </View>
            <Dropdown
              onChangeText={text => console.log(text)}
              style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
              itemTextStyle={styles.itemTextStyle}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              search
              data={rezepte
                .map(Rezept => ({
                  label: Rezept.Name,
                  value: Rezept.ID,
                }))
                .reverse()}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? 'Rezept auswählen' : '...'}
              searchPlaceholder="Suche..."
              value={selectedRezeptID}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setSelectedRezeptID(item.value);
                setSelectedRezeptName(item.label);
                setIsFocus(false);
              }}
            />
            <View
              style={{flex: 2, width: 300, paddingTop: 30}}
              flexDirection="row">
              <TouchableOpacity
                style={{
                  flex: 1,
                  height: 40,
                  backgroundColor: '#000',
                  borderWidth: 2,
                  borderRadius: 6,
                  paddingVertical: 1,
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
                  handleAddKochRezept();
                }}>
                <Text
                  style={{
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: 16,
                    marginTop: 5,
                  }}>
                  Speichern
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  height: 40,
                  backgroundColor: '#000',
                  borderWidth: 2,
                  borderRadius: 6,
                  paddingVertical: 1,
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
                    fontSize: 16,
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
    backgroundColor: '#b3daff',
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
    flex: 2,
    width: 300,
    // borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#000000',
    paddingHorizontal: 8,
    marginBottom: 10,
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
    marginVertical: -15,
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

export default Kochen;
