import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  Easing,
} from "react-native";
import { Calendar } from "react-native-calendars";
import { Ionicons } from "@expo/vector-icons";
import useThemeColors from "../hooks/useThemeColors";

interface Props {
  selectedDate: string;
  onSelect: (date: string) => void;
}

export default function DatePickerDropdown({ selectedDate, onSelect }: Props) {
  const [modalVisible, setModalVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(300)).current;
  const theme = useThemeColors();

  const displayDate = selectedDate || new Date().toISOString().split("T")[0];

  const openModal = () => setModalVisible(true);

  const closeModal = () => {
    Animated.timing(slideAnim, {
      toValue: 300,
      duration: 250,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start(() => setModalVisible(false));
  };

  useEffect(() => {
    if (modalVisible) {
      slideAnim.setValue(300);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 250,
        easing: Easing.ease,
        useNativeDriver: true,
      }).start();
    }
  }, [modalVisible]);

  const onDayPress = (day: any) => {
    onSelect(day.dateString);
    closeModal();
  };

  return (
    <View>
      <TouchableOpacity
        style={[styles.dropdown, { backgroundColor: theme.cardBackground }]}
        onPress={openModal}
      >
        <Text style={[styles.label, { color: theme.gray }]}>Date: </Text>
        <Text style={[styles.dropdownText, { color: theme.text }]}>
          {new Date(displayDate).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "2-digit",
          })}
        </Text>
        <Ionicons
          name="chevron-down"
          size={18}
          color={theme.text}
          style={{ marginLeft: 4 }}
        />
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="none">
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[
              styles.modalContent,
              { backgroundColor: theme.cardBackground },
              { transform: [{ translateY: slideAnim }] },
            ]}
          >
            <Text style={[styles.modalTitle, { color: theme.text }]}>
              Select Date
            </Text>
            <Calendar
              theme={{
                backgroundColor: theme.cardBackground,
                calendarBackground: theme.cardBackground,
                textSectionTitleColor: theme.gray,
                dayTextColor: theme.text,
                monthTextColor: theme.text,
                todayTextColor: theme.main,
              }}
              current={displayDate}
              onDayPress={onDayPress}
              markedDates={{
                [displayDate]: {
                  selected: true,
                  selectedColor: theme.selectedColor,
                  selectedTextColor: theme.main,
                },
              }}
            />
            <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
              <Ionicons name="close" size={22} color={theme.gray} />
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dropdownText: { fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    padding: 20,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    width: "100%",
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
  label: {
    fontSize: 14,
    marginRight: 2,
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 5,
  },
});
