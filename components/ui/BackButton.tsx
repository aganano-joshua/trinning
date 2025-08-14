import { View, Text } from 'react-native'
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';
import React from 'react'

const BackButton = () => {
  return (
    <View>
      <MaterialIcons name="arrow-back-ios" size={24} color="black" />
    </View>
  )
}

export default BackButton