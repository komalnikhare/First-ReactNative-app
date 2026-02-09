import { Alert, SafeAreaView, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import AppTextInput from "../components/AppTextInput";
import AppButton from "../components/AppButton";
import { addBook, updateBook } from "../apiConfig/bookApi";

const AddBookScreen = ({ onClose, onCreateSuccess, selectedItem }) => {
  const [bookName, setBookName] = useState(selectedItem?.book_title ?? "");
  const [authorName, setAuthorName] = useState(selectedItem?.name_of_outher ?? "");
  const [coverImage, setCoverImage] = useState(selectedItem?.cover ?? "");
  const [price, setPrice] = useState(selectedItem?.price_of_book ?? "");

  const createNewBook = () => {
    addBook({
      body: {
        book_title: bookName,
        name_of_outher: authorName,
        cover: coverImage,
        price_of_book: price,
      },
      onSuccess: () => {
        onClose();
        onCreateSuccess && onCreateSuccess();
      },
      onError: () => {
        Alert.alert("Failed to add Book!");
      },
    });
  };

  const update = () => {
    updateBook({
      onSuccess: () =>{
        onClose();
        onCreateSuccess && onCreateSuccess();

      },
      onError: () =>{
        Alert.alert("Failed to update Book!");
      },
      itemId: selectedItem?.id,
      body: {
        book_title: bookName,
        name_of_outher: authorName,
        cover: coverImage,
        price_of_book: price,
      },
    });
  }

  return (
    <SafeAreaView>
      <Ionicons name="close-circle" size={24} color="red" onPress={onClose} />
      <View style={styles.body}>
        <Text style={styles.title}>Add Book Screen</Text>
        <AppTextInput
          value={bookName}
          onChangeText={setBookName}
          placeHolder={"Book Name"}
        />
        <AppTextInput
          value={authorName}
          onChangeText={setAuthorName}
          placeHolder={"Author Name"}
        />
        <AppTextInput
          value={coverImage}
          onChangeText={setCoverImage}
          placeHolder={"Cover Image"}
        />
        <AppTextInput
          value={price}
          onChangeText={setPrice}
          placeHolder={"Price"}
          keyboardType={"numeric"}
        />

        <AppButton onPress={!!selectedItem? update : createNewBook} />
      </View>
    </SafeAreaView>
  );
};

export default AddBookScreen;

const styles = StyleSheet.create({
  body: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
