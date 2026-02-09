import { StyleSheet, Text, View, Image, TouchableOpacity, Platform } from "react-native";
import React from "react";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';

const BookCard = ({title, author, price, imageUrl, onDeleteItem, onEditItem}) => {
  return (
    <View style={styles.container}>
      {/* Image Section */}
      <Image
        source={{ uri: imageUrl }}
        style={styles.coverImage}
      />

      {/* Details Section */}
      <View style={styles.containerDetails}>
        <Text style={styles.bookName}>{title} </Text>
        <Text style={styles.authorName}>{author}</Text>
        <Text style={styles.price}>${price} </Text>
      </View>

      {/* Delete and edit button */}
      <View style={styles.delEditContainer}>
        <TouchableOpacity style={styles.cercleButton} onPress={onDeleteItem}>
            <MaterialIcons name="delete-outline" size={20} color="red" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cercleButton} onPress={onEditItem}>
            <AntDesign name="edit" size={20} color="#25a" />
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default BookCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginTop: Platform.OS === "android" ? 30 : 10,
    marginBottom: 10
  },
  coverImage: {
    height: 120,
    width: "25%",
    borderRadius: 8,
    resizeMode: "stretch",
  },
  containerDetails: {
    flex: 1,
    marginTop: 10,
    marginHorizontal: 10,
  },
  bookName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  authorName: {
    fontSize: 14,
    color: "#888",
    marginVertical:3
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#25a",
  },
    delEditContainer: {
        flexDirection: 'row',
        alignItems:'center',


    },
    cercleButton:{
        height:40,
        width:40,
        borderRadius:20,
        backgroundColor:"#eee",
        justifyContent:'center',
        alignItems:'center',
        marginStart:10
    }
});
