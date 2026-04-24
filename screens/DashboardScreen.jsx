import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import fetchData from '../components/RecipeFetch';
import {IconButton, Checkbox, Snackbar} from 'react-native-paper';

const Dashboard = () => {
  const [urlRecipe, setUrlRecipe] = useState('');

  const [visible, setVisible] = React.useState(false);
  const onDismissSnackBar = () => setVisible(false);

  return (
    <>
      <View>
        <Text
          style={{
            color: '#333333',
            fontSize: 25,
            textAlign: 'center',
            width: '100%',
            fontWeight: '500',
          }}>
          👨‍🍳 Chefkoch Rezepte 👨‍🍳
        </Text>
        <TextInput
          style={{
            height: 40,
            borderWidth: 1,
            paddingLeft: 10,
            paddingRight: 30,
            borderColor: '#000',
            borderRadius: 6,
            paddingVertical: 8,
            marginTop: 20,
            marginHorizontal: 12,
            marginBottom: 20,
            paddingHorizontal: 16,
            color: '#000000',
          }}
          value={urlRecipe}
          onChangeText={userText => setUrlRecipe(userText)} // Hier ändern: onChange zu onChangeText
          placeholder="Chefkoch URL (vegan only)"
          placeholderTextColor="#a3a3a3"
        />
        <TouchableOpacity
          style={{
            backgroundColor: '#000',
            borderWidth: 2,
            borderRadius: 6,
            paddingVertical: 12,
            marginVertical: 24,
            marginHorizontal: 12,
            alignItems: 'center',
            shadowColor: '#000',
            paddingHorizontal: 16,
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.8,
            shadowRadius: 3,
          }}
          onPress={() => {
            fetchData(urlRecipe);
            setVisible(true);
            setUrlRecipe("");
          }}>
          <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 20}}>
            Hinzufügen
          </Text>
        </TouchableOpacity>
      </View>
      <Snackbar visible={visible} onDismiss={onDismissSnackBar} duration={5000}>
        Rezept erfolgreich eingefügt!
      </Snackbar>
    </>
  );
};
export default Dashboard;
