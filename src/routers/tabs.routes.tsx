
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import Home from "../pages/Home/index";
import { View } from "react-native";

const {Navigator, Screen} = createBottomTabNavigator();


export function TabRoutes() {
    return(

        <Navigator>
            <Screen name="Home" component={Home}/>  
        </Navigator>

    )
}