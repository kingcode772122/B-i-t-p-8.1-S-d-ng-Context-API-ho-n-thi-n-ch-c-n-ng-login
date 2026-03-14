import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useContext } from "react";
import { AppProvider,AppContext } from "../context/AppContext";

import SignIn from "../screens/SignIn";
import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

function MainTabs(){
  return(
    <Tab.Navigator
      screenOptions={{
        headerStyle:{backgroundColor:"#bde9ff"},
        tabBarStyle:{backgroundColor:"#e6f7ff"}
      }}
    >
      <Tab.Screen name="Explorer" component={HomeScreen}/>
      <Tab.Screen name="Account" component={ProfileScreen}/>
    </Tab.Navigator>
  )
}

function Root(){

  const {isLoggedIn} = useContext(AppContext)

  return(
    <>
      {isLoggedIn ? <MainTabs/> : <SignIn/>}
    </>
  )
}

export default function App(){
  return(
    <AppProvider>
      <Root/>
    </AppProvider>
  )
}