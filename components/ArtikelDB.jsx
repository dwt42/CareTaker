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
        'artikel ' +
        '(ID INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT, Menge TEXT, Einheit TEXT);',
    );
    console.log('artikel created');
  });
};

const getData = () => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM artikel;',
      [],
      (tx, results) => {
        const columns = results.rows.raw();
        console.log('Spalteninformationen für die "artikel"-Tabelle:', columns);
      },
      (tx, error) => {
        console.error('Fehler beim Abrufen der Spalteninformationen:', error);
      },
    );
  });
};

const setData = (name, menge, einheit) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO artikel (Name, Menge, Einheit) VALUES (?, ?, ?)',
      [name, menge, einheit],
      (tx, results) => {
        // Erfolgreich eingefügt
        // console.log('Artikel erfolgreich hinzugefügt:', results, name, description, menge, einheit);
        console.log('Name1 des Todos mit ID ' + name + menge + einheit);
      },
      (tx, error) => {
        // Fehler beim Einfügen
        console.error('Fehler beim Hinzufügen des Artikels:', error);
      },
    );
  });
};

const deleteArtikel = id => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM artikel WHERE ID = ?',
      [id],
      (tx, results) => {
        // Erfolgreich gelöscht
        console.log(`Artikel mit ID ${id} erfolgreich gelöscht:`, results);
      },
      (tx, error) => {
        // Fehler beim Löschen
        console.error('Fehler beim Löschen des Artikel:', error);
      },
    );
  });
};

const getArtikel = id => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM artikel WHERE ID = ?',
        [id],
        (tx, results) => {
          if (results.rows.length > 0) {
            const artikelName = results.rows.item(0).Name;
            const artikelMenge = results.rows.item(0).Menge;
            const artikelEinheit = results.rows.item(0).Einheit;
            console.log(
              'Name des Artikels mit ID ' +
                id +
                artikelMenge +
                artikelEinheit +
                ':',
              artikelName,
              artikelMenge,
              artikelEinheit,
            );
            const array = [artikelName, artikelMenge, artikelEinheit];
            resolve(array);
          } else {
            console.log('Kein Artikel mit der ID ' + id + ' gefunden.');
            resolve(null); // Oder reject() mit einer Fehlermeldung
          }
        },
        (tx, error) => {
          console.error('Fehler beim Abrufen des Artikels:', error);
          reject(error);
        },
      );
    });
  });
};

const UpdateArtikel = (id, name, menge, einheit) => {
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE artikel SET name = ?, menge = ?, einheit = ? WHERE ID = ?',
      [name, menge, einheit, id],
      (tx, results) => {
        // Erfolgreich gelöscht
        console.log(
          'Name des Todos mit ID ' + id + name,
          menge,
          einheit + ':',
          name,
          menge,
          einheit,
        );
      },
      (tx, error) => {
        // Fehler beim Löschen
        console.error('Fehler beim Löschen des Artikels:', error);
      },
    );
  });
};

export {
  db,
  createTable,
  setData,
  getData,
  deleteArtikel,
  getArtikel,
  UpdateArtikel,
};
