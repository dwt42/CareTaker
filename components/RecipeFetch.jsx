import React from 'react';
import {View, Button, Linking} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import {
  setData,
  getData,
  deleteRezept,
  getRezept,
  UpdateRezept,
} from './RezeptDB';

const openWebsite = () => {
  // Die URL der zu öffnenden Website
  const websiteUrl = 'https://an3x.org/';

  // Öffne die Website in einem externen Browser
  Linking.openURL(websiteUrl).catch(err =>
    console.error('Fehler beim Öffnen der Website:', err),
  );
};

// Normale Funktion außerhalb der Komponente
const fetchData = async recipeUrl => {
  const parts = recipeUrl.split('/');
  const idIndex = parts.indexOf('rezepte') + 1;
  const recpieID = parts[idIndex];
  const apiUrl = 'https://api.chefkoch.de/v2/recipes/' + recpieID;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    if (
      'ingredientGroups' in data &&
      'ingredients' in data['ingredientGroups'][0] &&
      'totalTime' in data &&
      'title' in data &&
      'instructions' in data
    ) {
      const time = data['totalTime'];
      const title = data['title'];
      const instructions = data['instructions'];

      console.log(time + ' , ' + title) + ' , ' + instructions;
      const ingredients = data['ingredientGroups'][0]['ingredients'];
      let allIngredients = '';
      ingredients.forEach(ingredient => {
        const ingredientName = ingredient['name'];
        const ingredientAmount = ingredient['amount'];
        const ingredientUnit = ingredient['unit'];
        let combinedString =
          ingredientAmount + ' ' + ingredientUnit + ' ' + ingredientName;
        allIngredients += '\n' + combinedString;
      });
      console.log(allIngredients);
      setData(title, instructions, allIngredients);
    } else {
      console.log('Zutaten konnten nicht geladen werden.');
    }
  } catch (error) {
    console.error('Fehler beim Datenabruf:', error);
  }
};

export default fetchData;
