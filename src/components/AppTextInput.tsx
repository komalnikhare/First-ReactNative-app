import { View, Text, TextInput, StyleSheet } from "react-native";
import React from "react";

const AppTextInput = ({
  value,
  onChangeText,
  placeHolder,
  keyBoardType
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeHolder}
        keyboardType={keyBoardType}
      ></TextInput>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#EEEFEE",
    width: "100%",
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    paddingHorizontal: 8,
    marginBottom: 20,
  },
});

export default AppTextInput;
