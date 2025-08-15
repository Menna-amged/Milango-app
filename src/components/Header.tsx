import React from "react";
import { View, Image, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons"; 
import useThemeColors from "../hooks/useThemeColors";

export default function Header() {
  const theme = useThemeColors();


  return (
    <SafeAreaView style={{ backgroundColor: theme.cardBackground }}>
      <View style={[styles.header, { backgroundColor: theme.cardBackground }]}>
    
        <TouchableOpacity onPress={() => {}}>
          <MaterialIcons name="search" size={28} color={theme.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
      <Image
          source={
            theme.isDark
              ? require("../../assets/dark-logo.png")
              : require("../../assets/logoo.png")
          }
          style={styles.logo}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 50,
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingTop:20,
  },
  logo: {
    width: 130,
    height: 100,
    resizeMode: "contain",
    marginRight: 16,
    marginLeft: 16,
  },
});
