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
        'kochen ' +
        '(ID INTEGER PRIMARY KEY AUTOINCREMENT, Date TEXT, RezeptID Integer);',
    );
    console.log('kochen created');
  });
};

const getData = () => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM kochen;',
      [],
      (tx, results) => {
        const columns = results.rows.raw();
        console.log('Spalteninformationen für die "kochen"-Tabelle:', columns);
      },
      (tx, error) => {
        console.error('Fehler beim Abrufen der Spalteninformationen:', error);
      },
    );
  });
};

const getRezeptNameByID = (rezeptID, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT Name FROM rezepte WHERE ID = ?;',
      [rezeptID],
      (tx, results) => {
        const name = results.rows.item(0).Name;
        callback(name);
      },
    );
  });
};

const setData = (date, rezeptID) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO kochen (Date, RezeptID) VALUES (?, ?)',
      [date, rezeptID],
      (tx, results) => {
        console.log('Name1 des Kochen mit ID ' + date + rezeptID);
      },
      (tx, error) => {
        // Fehler beim Einfügen
        console.error('Fehler beim Hinzufügen des Rezepts zu Kochen:', error);
      },
    );
  });
};

const deleteKochen = id => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM kochen WHERE ID = ?',
      [id],
      (tx, results) => {
        // Erfolgreich gelöscht
        console.log(`Kochen mit ID ${id} erfolgreich gelöscht:`, results);
      },
      (tx, error) => {
        // Fehler beim Löschen
        console.error('Fehler beim Löschen des Kochen:', error);
      },
    );
  });
};

export {db, createTable, setData, getData, deleteKochen, getRezeptNameByID};
