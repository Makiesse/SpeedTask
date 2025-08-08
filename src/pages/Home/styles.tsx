import { StyleSheet } from "react-native";





const HomeStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#242A32",
        alignItems: "center",
    },
    header: {
        gap: 10,
        padding: 20,
        width: "100%"
    },
    title: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 10,
    },
    search: {

        backgroundColor: "#3A3F47",
        borderRadius: 15,
        height: 40,
        paddingHorizontal: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 10,
        width: "100%",
       
        
        

 
    },
});

export default HomeStyles;
