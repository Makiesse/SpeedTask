import { StyleSheet } from "react-native";





const StartStyles = StyleSheet.create({
    container: {

        flex:1,
        height:'100%',
        padding: 20,
        justifyContent:'flex-end'

    },
    content: {

        height: "40%",
        padding: 10,
        justifyContent:'flex-start',
        alignItems:'center'
    },
    title:{

        fontSize:28,
        fontStyle:'normal',
        fontWeight:'bold',
        textAlign:'center',
        marginBottom:10,

    },
    description:{
        fontSize:15,
        fontStyle:'normal',
        textAlign:'center',
        color:'#888181',
        marginBottom:30,
    },
    buttonStart:{
        color:'#fff',
        width:'100%',
        height:"18%",
        borderRadius: 15,
        backgroundColor:'#5F33E1',
        flexDirection:'row',
        alignItems: 'center',
        justifyContent:'space-between',
        paddingLeft: 100,
        paddingRight: 30,
    },
    buttonText:{

        fontSize:25,
        fontStyle:'normal',
        fontWeight:'bold',
        textAlign:'center',
        color:'#fff',

    },


})

export default StartStyles;
