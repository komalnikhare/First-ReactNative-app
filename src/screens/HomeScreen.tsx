import { View, Text, SafeAreaView, FlatList, Modal } from "react-native";
import React, { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import { deleteBookById, getListOfBooks } from "../apiConfig/bookApi";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";
import AddButton from "../components/AddButton";
import AddBookScreen from "./AddBookScreen";

const HomeScreen = () => {
  const [bookList, setBookList] = useState([]);
  const [isModelVisible, setModelVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const getBookList = () => {
    getListOfBooks({
      onSuccess: (books) => setBookList(books),
      onError: (error) => console.error("Failed to fetch books:", error),
    });
  };

  useEffect(() => {
    getBookList();
  }, []);

  const onDeleteItem = (item) => {
    deleteBookById({
      onSuccess: () => {
        getBookList();
      },
      onError: (error) => console.error("Failed to delete book:", error),
      itemId: item.id,
    });
  };

  const onEditItem = (item) => {
    setModelVisible(true);
    setSelectedItem(item);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={bookList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <BookCard
            title={item.book_title}
            author={item.name_of_outher}
            price={item.price_of_book}
            imageUrl={item.cover}
            onDeleteItem={() => onDeleteItem(item)}
            onEditItem={() => {
              onEditItem(item);
            }}
          />
        )}
      />
      <AddButton
        onPress={() => {
            setSelectedItem(null);
            setTimeout(() => setModelVisible(true), 100);
          
        }}
      />
      <Modal visible={isModelVisible} animationType="slide">
        <AddBookScreen
          onClose={() => setModelVisible(false)}
          onCreateSuccess={() => getBookList()}
          selectedItem={selectedItem}
        />
      </Modal>
    </SafeAreaView>
  );
};

export default HomeScreen;
