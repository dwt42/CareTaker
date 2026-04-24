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
        'todos ' +
        '(ID INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT, isCompleted INTEGER, Category TEXT, Person TEXT, Description TEXT, Date TEXT);',
    );
    console.log('todos created');
  });
};

const getData = () => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT ID, Name, isCompleted FROM todos;',
      [],
      (tx, results) => {
        const columns = results.rows.raw();
        console.log('Spalteninformationen für die "todos"-Tabelle:', columns);
      },
      (tx, error) => {
        console.error('Fehler beim Abrufen der Spalteninformationen:', error);
      },
    );
  });
};

const setData = (todoTitle, category, person, description, date) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO todos (Name, isCompleted, Category, Person, Description, Date) VALUES (?, ?, ?, ?, ?, ?)',
      [todoTitle, 0, category, person, description, date],
      (tx, results) => {
        // Erfolgreich eingefügt
        // console.log('Todo erfolgreich hinzugefügt:', results, category, person, description);
        console.log(
          'Name1 des Todos mit ID ' +
            todoTitle +
            category +
            person +
            description +
            date,
        );
      },
      (tx, error) => {
        // Fehler beim Einfügen
        console.error('Fehler beim Hinzufügen des Todos:', error);
      },
    );
  });
};

const deleteTodo = id => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM todos WHERE ID = ?',
      [id],
      (tx, results) => {
        // Erfolgreich gelöscht
        console.log(`Todo mit ID ${id} erfolgreich gelöscht:`, results);
      },
      (tx, error) => {
        // Fehler beim Löschen
        console.error('Fehler beim Löschen des Todos:', error);
      },
    );
  });
};

const updateCHECKED = (id, isChecked) => {
  let newStatus;
  if (isChecked === 0) {
    newStatus = 1;
  } else {
    newStatus = 0;
  }
  db.transaction(tx => {
    tx.executeSql('UPDATE todos set isCompleted= ? WHERE ID = ?', [
      newStatus,
      id,
    ]);
  });
};

const getTodo = id => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM todos WHERE ID = ?',
        [id],
        (tx, results) => {
          if (results.rows.length > 0) {
            const todoName = results.rows.item(0).Name;
            const category = results.rows.item(0).Category;
            const person = results.rows.item(0).Person;
            const description = results.rows.item(0).Description;
            const date = results.rows.item(0).Date;
            console.log(
              'Name des Todos mit ID ' +
                id +
                category +
                person +
                description +
                ':',
              todoName,
              category,
              person,
              description,
            );
            const array = [todoName, category, person, description, date];
            resolve(array);
          } else {
            console.log('Kein Todo mit der ID ' + id + ' gefunden.');
            resolve(null); // Oder reject() mit einer Fehlermeldung
          }
        },
        (tx, error) => {
          console.error('Fehler beim Abrufen des Todo-Namens:', error);
          reject(error);
        },
      );
    });
  });
};

const UpdateTodo = (id, name, category, person, description, date) => {
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE todos SET name = ?, Category = ?, Person = ?, Description = ?, Date =? WHERE ID = ?',
      [name, category, person, description, date, id],
      (tx, results) => {
        // Erfolgreich gelöscht
        console.log(
          'Name des Todos mit ID ' + id + category + person + description + ':',
          name,
          category,
          person,
          description,
        );
      },
      (tx, error) => {
        // Fehler beim Löschen
        console.error('Fehler beim Löschen des Todos:', error);
      },
    );
  });
};

export {
  db,
  createTable,
  setData,
  getData,
  deleteTodo,
  updateCHECKED,
  getTodo,
  UpdateTodo,
};
