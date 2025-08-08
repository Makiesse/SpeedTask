import { StyleSheet } from "react-native";
import * as Font from 'expo-font';
import { useFonts } from 'expo-font';




const SigninStyles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent:'flex-end',
        margin:15,
    },
    header: {
        gap: 10,
        padding: 20,
        width: "100%"
    },
    title: {
        color: '#5f33e1ca',
        fontFamily:'LexendDeca-Bold',
        fontSize: 20,
        textAlign: "center",
        marginTop: 10,
    },
    search: {

        backgroundColor: 'transparent',
        borderWidth:1,
        borderBlockColor: '#5f33e1ca',
        borderRadius: 15,
        height: '10%',
        paddingHorizontal: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 10,
        width: "100%",
        marginBottom: 20,
       
    },
    textInput: {

        backgroundColor: 'transparent',
        color: '#5f33e1',
        width: "100%",
        fontSize:18,
        textAlign:'center'

       
    },
});

export default SigninStyles;
