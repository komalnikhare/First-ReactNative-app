import axios from "axios";
import { Alert } from "react-native";

const endpointURL = "https://6980e4b46570ee87d510a439.mockapi.io/books";

  export const getListOfBooks = async ({onSuccess, onError}) => {
    try {
      const response = await axios.get(endpointURL);
     onSuccess &&  onSuccess(response.data);
    } catch (error) {
      console.error("Error fetching books:", error);
      onError && onError(error);
    }
  };

  export const getBookById = async ({onSuccess, onError, itemId}) => {
    try {
      const response = await axios.get(`${endpointURL}/${itemId}`);
      onSuccess && onSuccess(response.data);
    } catch (error) {
       onError && onError(error);
      console.error("Error fetching books:", error);
    }
  };

 export const deleteBookById = async ({onSuccess, onError,  itemId}) => {
    try {
      const response = await axios.delete(`${endpointURL}/${itemId}`);
      Alert.alert("Book is deleted successfully!");
      // Optionally, refresh the book list after deletion
      //getListOfBooks();
      onSuccess && onSuccess(response.data);
    } catch (error) {
      console.error("Error deleting book:", error);
      onError && onError(error);
    }
  };


 export const addBook = async ({onSuccess, onError, body}) => {
    try{
      const response = await axios.post(endpointURL, body);
      Alert.alert("Book is Added successfully!");
      // Optionally, refresh the book list after deletion
      getListOfBooks();
      onSuccess && onSuccess(response.data);

    }catch(error){
      console.error("Error adding book:", error)
      onError && onError(error);
    }
  }

  export const updateBook = async ({onSuccess, onError, body, itemId}) => {
    try{
      const response = await axios.put(`${endpointURL}/${itemId}`, body);
      Alert.alert("Book is updated successfully!");
      // Optionally, refresh the book list after deletion
      getListOfBooks();
     onSuccess && onSuccess(response.data);

    }catch(error){
       onError && onError(error);
      console.error("Error updating book:", error)
    }
  }
