import SQLite from 'react-native-sqlite-storage';
import React, {Button, useState, useEffect} from 'react';
import {create} from 'react-test-renderer';
import {View, StyleSheet, Image, Text, TextInput, Alert} from 'react-native';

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

const createTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      'CREATE TABLE IF NOT EXISTS ' +
        'rezepte ' +
        '(ID INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT, Description TEXT, Zutaten Text);',
    );
    console.log('rezepte created');
  });
};

const getData = () => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM rezepte;',
      [],
      (tx, results) => {
        const columns = results.rows.raw();
        console.log('Spalteninformationen für die "rezepte"-Tabelle:', columns);
      },
      (tx, error) => {
        console.error('Fehler beim Abrufen der Spalteninformationen:', error);
      },
    );
  });
};

const setData = (name, description, zutaten) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO rezepte (Name, Description, Zutaten) VALUES (?, ?, ?)',
      [name, description, zutaten],
      (tx, results) => {
        // Erfolgreich eingefügt
        // console.log('Artikel erfolgreich hinzugefügt:', results, name, description, menge, einheit);
        console.log('Name1 des Rezepts mit ID ' + name + description + zutaten);
      },
      (tx, error) => {
        // Fehler beim Einfügen
        console.error('Fehler beim Hinzufügen des Rezepts', error);
      },
    );
  });
};

const deleteRezept = id => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM rezepte WHERE ID = ?',
      [id],
      (tx, results) => {
        // Erfolgreich gelöscht
        console.log(`Rezept mit ID ${id} erfolgreich gelöscht:`, results);
      },
      (tx, error) => {
        // Fehler beim Löschen
        console.error('Fehler beim Löschen des Rezepts:', error);
      },
    );
  });
};

const getRezept = id => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM rezepte WHERE ID = ?',
        [id],
        (tx, results) => {
          if (results.rows.length > 0) {
            const rezeptName = results.rows.item(0).Name;
            const rezeptDescription = results.rows.item(0).Description;
            const rezeptZutaten = results.rows.item(0).Zutaten;
            console.log(
              'Name des Rezepts mit ID ' +
                id +
                rezeptDescription +
                rezeptZutaten +
                ':',
              rezeptName,
              rezeptDescription,
              rezeptZutaten,
            );
            const array = [rezeptName, rezeptDescription, rezeptZutaten];
            resolve(array);
          } else {
            console.log('Kein Rezept mit der ID ' + id + ' gefunden.');
            resolve(null); // Oder reject() mit einer Fehlermeldung
          }
        },
        (tx, error) => {
          console.error('Fehler beim Abrufen des Rezepts:', error);
          reject(error);
        },
      );
    });
  });
};

const UpdateRezept = (id, name, description, zutaten) => {
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE rezepte SET name = ?, description = ?, zutaten = ? WHERE ID = ?',
      [name, description, zutaten, id],
      (tx, results) => {
        // Erfolgreich gelöscht
        console.log(
          'Name des Rezepts mit ID ' + id + name,
          description,
          zutaten + ':',
          name,
          description,
          zutaten,
        );
      },
      (tx, error) => {
        // Fehler beim Löschen
        console.error('Fehler beim Updaten des Rezepts:', error);
      },
    );
  });
};

export {
  db,
  createTable,
  setData,
  getData,
  deleteRezept,
  getRezept,
  UpdateRezept,
};
