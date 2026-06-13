import { globalStyles, colors } from "@/styles/global";
import { Tabs } from "expo-router";
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';

const TabsLayout = () => {
    return(
        <Tabs screenOptions={{headerShown: false}}>
            <Tabs.Screen name="index" options={{
                    title: "Home",
                    tabBarIcon: ({color, size}) =>(
                        <Ionicons name='home' size={size} color={color}></Ionicons>
                    )
                }}>
            </Tabs.Screen>
            <Tabs.Screen name="profile" options={{
                    title: "You",
                    tabBarIcon: ({color, size}) =>(
                        <Ionicons name='accessibility' size={size} color={color}></Ionicons>
                    )
                }}>
            </Tabs.Screen>
            <Tabs.Screen name="cart" options={{
                    title: "Cart",
                    tabBarIcon: ({color, size}) =>(
                        <Ionicons name='cart' size={size} color={color}></Ionicons>
                    )
                }}>
            </Tabs.Screen>
            <Tabs.Screen name="browse" options={{
                    title: "Browse",
                    tabBarIcon: ({color, size}) =>(
                        <Ionicons name='menu' size={size} color={color}></Ionicons>
                    )
                }}>
            </Tabs.Screen>
            <Tabs.Screen name="ai" options={{
                    title: "AskAndy",
                    tabBarIcon: ({color, size}) =>(
                        <Ionicons name='chatbox-ellipses' size={size} color={color}></Ionicons>
                    )
                }}>
            </Tabs.Screen>
        </Tabs>
    )
}

export default TabsLayout