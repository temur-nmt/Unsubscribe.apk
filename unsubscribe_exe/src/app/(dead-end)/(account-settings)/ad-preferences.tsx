import { globalStyles, colors } from "@/styles/global";

import { ScrollView, Text } from "react-native";

const DummyComponent = () => {
    return (
        <ScrollView contentContainerStyle={[globalStyles.container, {justifyContent: "flex-start", paddingTop: 10, paddingBottom: 30}]}>
            <Text>This is a placeholder.</Text>
        </ScrollView>
    )  
}

export default DummyComponent