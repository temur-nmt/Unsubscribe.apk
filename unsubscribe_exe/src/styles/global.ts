import { StyleSheet } from "react-native";

//-----------------------------------------
//                  USAGE
//-----------------------------------------
// This document holds only Styles which are applied "globally".
// "globally" means: if you use a styling for a component in more than just one place.

// holds universally applied colours
export const colors = {
    background: '#ffffff'
}

export const globalStyles = StyleSheet.create({
    container: {
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.background,
        width: "100%"
    },
    safeArea: {
      flex: 1
    }
})