import { View,Text,StyleSheet,TextInput } from "react-native"

export default function HomeScreen(){

return(

<View style={styles.container}>

<Text style={styles.title}>Explorer</Text>

<TextInput
style={styles.search}
placeholder="Search for meals or area"
/>

<Text style={styles.section}>Top Categories</Text>

<View style={styles.boxRow}>
<View style={styles.foodBox}/>
<View style={styles.foodBox}/>
<View style={styles.foodBox}/>
</View>

<Text style={styles.section}>Popular Items</Text>

<View style={styles.boxRow}>
<View style={styles.foodCard}/>
<View style={styles.foodCard}/>
</View>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
padding:15,
backgroundColor:"#f7f7f7"
},

title:{
fontSize:24,
fontWeight:"bold"
},

search:{
borderWidth:1,
borderColor:"#ddd",
padding:10,
borderRadius:10,
marginVertical:10
},

section:{
fontSize:18,
fontWeight:"bold",
marginTop:15
},

boxRow:{
flexDirection:"row",
justifyContent:"space-between",
marginTop:10
},

foodBox:{
width:100,
height:80,
backgroundColor:"#ddd",
borderRadius:10
},

foodCard:{
width:"48%",
height:120,
backgroundColor:"#ddd",
borderRadius:10
}

})