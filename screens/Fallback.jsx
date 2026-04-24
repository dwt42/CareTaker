/* eslint-disable react-native/no-inline-styles */
import {Text, View, Image} from 'react-native';
import React from 'react';

const Fallback = () => {
  return (
    <View style={{alignItems: 'center'}}>
      <View
        style={{
          backgroundColor: '#fff',
          paddingVertical: 12,
          paddingHorizontal: 12,
          borderRadius: 6,
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.8,
          shadowRadius: 3,
          marginTop: 20,
        }}>
        <Text>foobar</Text>
      </View>
    </View>
  );
};

export default Fallback;
