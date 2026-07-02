import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  Modal,
  TextProps,
} from "react-native";
import { router, usePathname } from "expo-router";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

interface PopUpWindowProps extends TextProps {
  visible: boolean;
  onClose: (confirm: boolean) => void;
}

const PopUpWindow = ({ visible, onClose, children }: PopUpWindowProps) => {
  const [stage, setStage] = useState(0);
  const stages = [
    "Are you sure that you want to cancle the subscription?",
    "Are you really sure that you want to cancle the subscription?",
    "Are you really really sure that you want to cancle the subscription?",
    "Are you sure that you don't want to cancle the subscription?",
  ];

  const isLastStage = stage === stages.length - 1;
  const handleConfirm = () => {
    if (isLastStage) {
      setStage(0);
      onClose(false);
      return;
    }
    setStage((prev) => prev + 1);
  };
  const handleDeny = () => {
    if (isLastStage) {
      setStage(0);
      onClose(true);
      return;
    }
    onClose(false);
    return;
  };

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent={false}
      onRequestClose={() => onClose(false)}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Cancel Subscription</Text>

        <Text style={styles.bodyText}>{children}</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={() => onClose(true)}>
            <Text style={styles.buttonText}>Yes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => onClose(false)}
          >
            <Text style={styles.buttonText}>No</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 10,
  },
  highlightText: {
    fontWeight: "bold",
    color: "#ff0000",
  },
  bodyText: {
    fontSize: 16,
    color: "#4b5563",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    backgroundColor: "#5CA4A9",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#5CA4A9",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f1111",
  },
});

export default PopUpWindow;
