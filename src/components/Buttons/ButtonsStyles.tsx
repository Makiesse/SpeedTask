import { StyleSheet } from "react-native";

const ButtonsStyles = StyleSheet.create({


    buttonStart:{
        color:'#fff',
        width:'100%',
        height:"15%",
        borderRadius: 15,
        backgroundColor:'#5F33E1',
        flexDirection:'row',
        alignItems: 'center',
        justifyContent:'space-around',
        
    },
    buttonText:{
        fontFamily:'LexendDeca-Bold',
        fontSize:20,
        textAlign:'center',
        color:'#fff',

    },
    buttonNoIconText:{

        fontSize:25,
        fontFamily:'LexendDeca-Bold',
        textAlign:'center',
        color:'#fff',

    },
    linkButton:{
        color:'#fff',
        width:'100%',
        height:"10%",
        flexDirection:'row',
        alignItems: 'center',
        justifyContent:'space-around',
        
    },
    linkButtonText:{
        fontSize:20,
        fontFamily:'LexendDeca-Bold',
        textAlign:'center',
        color:'#5F33E1',
    }


})

export default ButtonsStyles;
