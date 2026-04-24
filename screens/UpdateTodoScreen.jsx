import {
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Button,
  StyleSheet,
} from 'react-native';
import React, {useCallback, useState, useEffect} from 'react';
import {IconButton, Checkbox} from 'react-native-paper';
import {db, getData, setData, getTodo, UpdateTodo} from '../components/TodoDB';
import TodoScreen from './TodoScreen';
import {useNavigation} from '@react-navigation/native';
import {Dropdown} from 'react-native-element-dropdown';
import DateTimePicker from '@react-native-community/datetimepicker';
import RNDateTimePicker from '@react-native-community/datetimepicker';

const AddTodoScreen = ({route}) => {
  const [todoTitle, setTodoTitle] = useState('');
  const [todoDescription, setTodoDescription] = useState('');
  const navigation = useNavigation();
  let todoName;
  const handleAddTodod = () => {
    UpdateTodo(
      todoID,
      todoTitle,
      selectedCategory,
      selectedPerson,
      todoDescription,
      date,
    );
    console.log('handleTodo func' + todoTitle);
    getData();
    setTodoTitle('');
    navigation.navigate('Todo');
  };
  const {todoID} = route.params;

  useEffect(() => {
    const fetchTodoData = async () => {
      const array = await getTodo(todoID);
      console.log('fetch function: ' + array[4]);
      setTodoTitle(array[0]);
      setTodoDescription(array[3]);
      setSelectedCategory(array[1]);
      setSelectedPerson(array[2]);
      setDate(array[4]);
    };
    fetchTodoData();
  }, [todoID]);

  // Dropdown
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const CategoryData = [
    '📊 Work/Job',
    '🏡 Personal Tasks',
    '📚 Education',
    '🎮 Leisure and Hobbies',
    '💰 Finances',
  ];

  const personCategories = [
    '👨‍💼 Work Colleagues',
    '👨‍👩‍👧‍👦 Family Members',
    '👫 Friends',
    '👩‍🏫 Classmates',
    '👥 Social Contacts',
  ];

  //datetimepicker
  let a = new Date();
  const year = a.getFullYear();
  const month = (a.getMonth() + 1).toString().padStart(2, '0'); // Monate im Date-Objekt beginnen bei 0
  const day = a.getDate().toString().padStart(2, '0');
  const newDate = `${year}-${month}-${day}`;
  const [date, setDate] = useState(newDate);
  const [mode, setMode] = useState('date');
  const [show, setShow] = useState(false);

  const onChange = useCallback((event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShow(false);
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
    setShow(true);
    setMode(modeToShow);
  };
  //Ende datetimepicker
  return (
    <View>
      <View style={{marginHorizontal: 16, marginTop: 40}}>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#000',
            borderRadius: 6,
            paddingVertical: 8,
            marginTop: -20,
            marginBottom: 20,
            paddingHorizontal: 16,
            color: '#000000',
          }}
          placeholder="Todo Titel"
          placeholderTextColor="#a3a3a3"
          value={todoTitle}
          onChangeText={userText => setTodoTitle(userText)}
        />
        <Dropdown
          style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
          itemTextStyle={styles.itemTextStyle}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={CategoryData.map(Category => ({
            label: Category,
            value: Category,
          }))}
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? 'Kategorie auswählen' : '...'}
          searchPlaceholder="Suche..."
          value={selectedCategory}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={item => {
            setSelectedCategory(item.value);
            setIsFocus(false);
          }}
        />

        <Dropdown
          style={[
            styles.dropdown,
            isFocus && {borderColor: 'blue'},
            {textColor: '#000'},
          ]}
          itemTextStyle={styles.itemTextStyle}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={personCategories.map(Person => ({
            label: Person,
            value: Person,
          }))}
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? 'Person auswählen' : '...'}
          searchPlaceholder="Suche..."
          value={selectedPerson}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={item => {
            setSelectedPerson(item.value);
            setIsFocus(false);
          }}
        />
        <View style={{marginBottom: 20, marginTop: 20}}>
          <TextInput
            style={{
              // flex: 1,
              height: 40,
              borderWidth: 1,
              paddingLeft: 10,
              paddingRight: 30, // Damit der Text nicht durch das Icon überlappt
              borderColor: '#000',
              borderRadius: 6,
              paddingVertical: 8,
              marginTop: -20,
              marginBottom: 20,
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
            style={{position: 'absolute', right: 10, top: -21}}
            icon="calendar-account-outline"
            size={22}
            onPress={() => showMode('date')}
          />
          {show && (
            <DateTimePicker
              value={new Date()}
              mode={mode}
              is24Hour={true}
              display="default"
              onChange={onChange}
            />
          )}
        </View>

        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#000',
            borderRadius: 6,
            paddingVertical: 8,
            marginTop: 0,
            marginBottom: 20,
            paddingHorizontal: 16,
            color: '#000000',
            textAlignVertical: 'top',
          }}
          placeholder="Beschreibung"
          placeholderTextColor={'#000000'}
          multiline={true}
          numberOfLines={8}
          value={todoDescription}
          onChangeText={userText => setTodoDescription(userText)}
        />
      </View>
      <View style={{marginHorizontal: 16}}>
        <TouchableOpacity
          style={{
            backgroundColor: '#000',
            borderWidth: 2,
            borderRadius: 6,
            paddingVertical: 12,
            marginVertical: 34,
            alignItems: 'center',
            shadowColor: '#000',
            paddingHorizontal: 16,
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.8,
            shadowRadius: 3,
          }}
          onPress={() => handleAddTodod()}>
          <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 20}}>
            Update
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default AddTodoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#533483',
    padding: 16,
    justifyContent: 'center',
    alignContent: 'center',
    color: '#000000',
  },
  itemTextStyle: {
    color: '#000000',
  },
  dropdown: {
    height: 50,
    // borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#000000',
    paddingHorizontal: 8,
    marginBottom: 10,
    color: '#000000',
    textColor: '#000000',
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
