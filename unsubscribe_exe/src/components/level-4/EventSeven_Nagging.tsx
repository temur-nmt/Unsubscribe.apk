import {
  View,
  ScrollView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  Modal,
  ViewProps,
} from "react-native";
import { router, usePathname } from "expo-router";
import { useEffect, useState, useRef } from "react";
import { globalStyles } from "@/styles/global";
import PopUpWindow from "../PopUPWindow";
import { TimerProgressBar, TimerState } from "../TimerProgressBar";
import { Ionicons } from "@expo/vector-icons";

interface EventProps {
  onFail: () => void;
  onSucces: () => void;
}

export const EventSeven_Nagging = ({ onFail, onSucces }: EventProps) => {
  const [popUp, setPopUp] = useState<boolean>(false);
  const [cancel, setCancel] = useState<boolean>(false);
  const [status, setStatus] = useState<TimerState>("IDLE");
  const [stage, setStage] = useState(0);
  const [question, setQuestion] = useState<String>("");

  const QUESTIONS = [
    {
      text: "Are you sure that you want to cancle the subscription?",
      correct: true,
    },
    {
      text: "Are you really sure that you want to cancle the subscription?",
      correct: true,
    },
    {
      text: "Are you really really sure that you want to cancle the subscription?",
      correct: true,
    },
    {
      text: "Are you sure that you don't want to cancle the subscription?",
      correct: false,
    },
  ];

  const handleDecision = (confirm: boolean) => {
    const current = QUESTIONS[stage];
    var nextStage: number = 0;
    if (confirm === current.correct) {
      setCancel(true);
      nextStage = stage + 1;
    } else {
      setStage(0);
      setCancel(false);
      //onFail();
    }

    setStage(nextStage);
    setPopUp(false);
    setStatus("RUNNING");

    if (nextStage < QUESTIONS.length) {
      triggerPopUp(nextStage);
      return;
    }
    return;
  };

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerPopUp = (nextStage: number) => {
    const delay = 6000 + Math.random() * 9000;

    timeoutRef.current = setTimeout(() => {
      const q = QUESTIONS[nextStage];
      setQuestion(q.text);
      setStatus("PAUSED");
      setPopUp(true);
    }, delay);
  };

  /*useEffect(() => {
    setStatus("RUNNING");
    triggerPopUp();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [processing]);
*/
  return (
    <ScrollView contentContainerStyle={globalStyles.container}>
      <TimerProgressBar status={status} />
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          setStatus("RUNNING");
          triggerPopUp(stage);
        }}
      >
        <Text style={styles.buttonText}>Cancel Subscription</Text>
      </TouchableOpacity>
      {cancel ? <Text>Cancel True</Text> : <Text>Cancel false</Text>}
      <PopUpWindow visible={popUp} onClose={handleDecision}>
        {question}
      </PopUpWindow>
    </ScrollView>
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
