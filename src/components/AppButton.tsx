import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

const AppButton = ({ onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Text style={styles.title}>Save</Text>
    </TouchableOpacity> 
  )
}

const styles = StyleSheet.create({
  container:{
    width: "100%",
    height: 50,
    backgroundColor: "#007BFF",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
    title:{
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold", 
    }
})
export default AppButton