import React, {useState} from 'react';
/* eslint-disable react-native/no-inline-styles */
import {View, Text, Touchable} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {Button, Divider, TextInput} from 'react-native-paper';
import {faker} from '@faker-js/faker';
import Clipboard from '@react-native-clipboard/clipboard';

const Settings = () => {
  const [Link, setLink] = useState('');
  const [GenLink1, setGenLink] = useState('');
  let GenLink = '';

  return (
    <View style={{marginTop: 12}}>
      <Text
        style={{
          color: '#333333',
          fontSize: 22,
          textAlign: 'center',
          width: '100%',
        }}>
        Link zum Beitreten eingeben
      </Text>
      <View style={{flexDirection: 'row', height: 40, marginTop: 20}}>
        <TextInput
          style={{
            borderWidth: 1,
            flexGrow: 1,
            borderColor: '#000',
            borderRadius: 6,
            marginHorizontal: 12,
            color: '#000000',
            textAlignVertical: 'center',
            justifyContent: 'center',
            maxWidth: '65%',
            height: 27,
          }}
          value={Link}
          onChangeText={userText => setLink(userText)}
          placeholderTextColor="#a3a3a3"
          placeholder="Link eingeben"
        />
        <TouchableOpacity
          style={{
            backgroundColor: '#000',
            borderRadius: 6,
            marginRight: 12,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.8,
            shadowRadius: 3,
            height: '100%',
            width: 100, // Beispiel für eine feste Breite
            justifyContent: 'center',
          }}
          onPress={() => console.log(Link)}>
          <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 16}}>
            Beitreten
          </Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          height: 1,
          width: '100%',
          backgroundColor: '#a3a3a3',
          marginTop: 18,
          shadowOpacity: 0.8,
          shadowRadius: 3,
        }}
      />
      <View>
        <Text
          style={{
            color: '#333333',
            fontSize: 22,
            textAlign: 'center',
            width: '100%',
            marginTop: 10,
          }}>
          Link zum Teilen erstellen
        </Text>
      </View>
      <TouchableOpacity
        style={{
          backgroundColor: '#000',
          borderRadius: 6,
          marginVertical: 24,
          marginHorizontal: 42,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: '#000',
          paddingHorizontal: 16,
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.8,
          shadowRadius: 3,
          height: 46,
        }}
        onPress={() => {
          (GenLink =
            'www.caretaker.com/share/' +
            faker.string.alphanumeric({casing: 'lower', length: 10})),
            console.log(GenLink);
          Clipboard.setString(GenLink);
          setGenLink(GenLink);
        }}>
        <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 20}}>
          Link generieren
        </Text>
      </TouchableOpacity>
      <Text
        style={{
          textAlign: 'center',
          color: '#333333',
          fontSize: 18,
          marginHorizontal: '33',
        }}>
        {GenLink1}
      </Text>
    </View>
  );
};
export default Settings;
