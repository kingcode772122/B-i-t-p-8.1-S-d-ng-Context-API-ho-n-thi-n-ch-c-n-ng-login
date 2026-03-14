import { useContext } from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { AppContext } from "../context/AppContext"

export default function ProfileScreen(){

const {setIsLoggedIn} = useContext(AppContext)

return(

<View style={styles.container}>

<View style={styles.header}/>

<Text style={styles.name}>Tiến Đạt</Text>
<Text style={styles.job}>Mobile developer</Text>

<Text style={styles.desc}>
I have above 5 years of experience in native mobile apps development
</Text>

<TouchableOpacity
style={styles.logout}
onPress={()=>setIsLoggedIn(false)}
>
<Text style={{color:"#fff"}}>Sign Out</Text>
</TouchableOpacity>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
alignItems:"center",
backgroundColor:"#fff"
},

header:{
height:150,
width:"100%",
backgroundColor:"#23a6d5"
},

name:{
fontSize:22,
fontWeight:"bold",
marginTop:20
},

job:{
color:"#23a6d5",
marginTop:5
},

desc:{
textAlign:"center",
padding:20,
color:"#555"
},

logout:{
backgroundColor:"orange",
padding:12,
borderRadius:8
}

})