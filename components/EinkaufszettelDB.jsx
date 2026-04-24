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
  //Einkaufsliste
  db.transaction(tx => {
    tx.executeSql(
      'CREATE TABLE IF NOT EXISTS ' +
        'einkaufszettel ' +
        '(ID INTEGER PRIMARY KEY AUTOINCREMENT, ArtikelID INTEGER, isCompleted INTEGER);',
    );
    console.log('einkaufszettel created');
  });
};

const getData = () => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM einkaufszettel;',
      [],
      (tx, results) => {
        const columns = results.rows.raw();
        console.log(
          'Spalteninformationen für die "einkaufszettel"-Tabelle:',
          columns,
        );
      },
      (tx, error) => {
        console.error('Fehler beim Abrufen der Spalteninformationen:', error);
      },
    );
  });
};

const getNameByID = (artikelID, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT Name FROM artikel WHERE ID = ?;',
      [artikelID],
      (tx, results) => {
        const name = results.rows.item(0).Name;
        callback(name);
      },
    );
  });
};

const setData = (artikelID, isCompleted) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO einkaufszettel (ArtikelID, isCompleted) VALUES (?, ?)',
      [artikelID, isCompleted],
      (tx, results) => {
        // Erfolgreich eingefügt
        console.log(
          'Name1 des Artikels mit ID ' +
            artikelID +
            ' eingefügt in Einkaufsliste',
        );
      },
      (tx, error) => {
        // Fehler beim Einfügen
        console.error('Fehler beim Hinzufügen in Einkaufzettel:', error);
      },
    );
  });
};

const deleteArtikelFromEinkaufszettel = ID => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM einkaufszettel WHERE ID = ?',
      [ID],
      (tx, results) => {
        // Erfolgreich gelöscht
        console.log(
          `Einkaufsartikel mit ID ${ID} erfolgreich gelöscht:`,
          results,
        );
      },
      (tx, error) => {
        // Fehler beim Löschen
        console.error('Fehler beim Löschen des Einkaufartikels:', error);
      },
    );
  });
};

const deleteGecheckteArtikelFromEinkaufsliste = () => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM einkaufszettel WHERE isCompleted = 1',
      [],
      (tx, results) => {
        // Erfolgreich gelöscht
        console.log(`Einkaufszettel mit abgehackt gelöscht!:`, results);
      },
      (tx, error) => {
        // Fehler beim Löschen
        console.error('Fehler beim Löschen des Einkaufzettelsliste:', error);
      },
    );
  });
};

const updateCHECKED = (ID, isCompleted) => {
  let newStatus;
  if (isCompleted === 0) {
    newStatus = 1;
  } else {
    newStatus = 0;
  }
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE einkaufszettel set isCompleted = ? WHERE ID = ?',
      [newStatus, ID],
      (tx, results) => {
        // Erfolgreich geupdated
        console.log(`artikel mit ID ${ID} erfolgreich geupdated:`, results);
      },
      (tx, error) => {
        // Fehler beim Updaten
        console.error('Fehler beim Updaten des artikels:', error);
      },
    );
  });
};

export {
  db,
  createTable,
  setData,
  getData,
  getNameByID,
  deleteArtikelFromEinkaufszettel,
  deleteGecheckteArtikelFromEinkaufsliste,
  updateCHECKED,
};
