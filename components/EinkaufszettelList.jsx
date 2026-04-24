/* eslint-disable react-native/no-inline-styles */
// TodoItem.js

import {
  Button,
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import {IconButton, Checkbox, Snackbar} from 'react-native-paper';
import {TouchableOpacity} from 'react-native-gesture-handler';
import React, {useState, useEffect} from 'react';
import {
  setData,
  getData,
  getNameByID,
  deleteArtikelFromEinkaufszettel,
  deleteGecheckteArtikelFromEinkaufsliste,
  updateCHECKED,
} from './EinkaufszettelDB';
import {useNavigation} from '@react-navigation/native';

const EinkaufsArtikel = ({item, onToggle, onDelete}) => {
  const [artikelName, setArtikelName] = useState('');
  getNameByID(item.ArtikelID, name => {
    setArtikelName(name);
    //console.log('artikelNameInnen: ' + artikelName);
  });
  //console.log("artikelNAmeAußen: " + artikelName);
  const navigation = useNavigation();
  return (
    <View>
      <TouchableWithoutFeedback>
        <View
          style={{
            backgroundColor: '#1e90ff',
            borderRadius: 6,
            paddingHorizontal: 6,
            paddingVertical: 0,
            marginBottom: 4,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            shadowColor: '#000',
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.8,
            shadowRadius: 3,
            width: '100%',
            height: 60,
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
                updateCHECKED(item.ID, item.isCompleted);
              }}
            />
            <View>
              <Text
                style={{color: '#333333', fontSize: 16, fontWeight: 'bold'}}>
                {artikelName}
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <IconButton
              style={{marginLeft: 10}}
              icon="trash-can"
              iconColor="#fff"
              onPress={() => deleteArtikelFromEinkaufszettel(item.ID)}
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

export default EinkaufsArtikel;
