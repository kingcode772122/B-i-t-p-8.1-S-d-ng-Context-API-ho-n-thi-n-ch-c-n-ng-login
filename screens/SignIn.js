import { View,Text,TextInput,TouchableOpacity,StyleSheet } from "react-native"
import { useContext } from "react"
import { AppContext } from "../context/AppContext"

export default function SignIn(){

 const {setIsLoggedIn} = useContext(AppContext)

 return(

<View style={styles.container}>

<Text style={styles.title}>Sign In</Text>

<Text>Email ID</Text>
<TextInput
style={styles.input}
placeholder="Enter your email here!"
/>

<Text>Password</Text>
<TextInput
style={styles.input}
placeholder="Enter your password here!"
secureTextEntry
/>

<TouchableOpacity
style={styles.loginBtn}
onPress={()=>setIsLoggedIn(true)}
>
<Text style={{color:"#fff",fontWeight:"bold"}}>Sign In</Text>
</TouchableOpacity>

<Text style={styles.signup}>
Not yet a member? <Text style={{color:"orange"}}>Sign Up</Text>
</Text>

</View>

 )

}

const styles = StyleSheet.create({

container:{
flex:1,
padding:25,
justifyContent:"center",
backgroundColor:"#fff"
},

title:{
fontSize:30,
fontWeight:"bold",
marginBottom:20,
textAlign:"center"
},

input:{
borderWidth:1,
borderColor:"#ccc",
borderRadius:8,
padding:12,
marginBottom:15
},

loginBtn:{
backgroundColor:"orange",
padding:15,
borderRadius:8,
alignItems:"center",
marginTop:10
},

signup:{
marginTop:20,
textAlign:"center"
}

})