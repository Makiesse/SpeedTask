import { View, Text, TextInput, ImageBackground } from "react-native";
import SignUpStyles from "./styles";
import { ButtonNotIcon, LinkButton } from "../../components/Buttons/Buttons";


const SignUp = () => {
    return (
        <ImageBackground style={SignUpStyles.container} source={require("../../assets/start.png")} resizeMode="cover" >

             <View style={SignUpStyles.header}>
                    <Text style={SignUpStyles.title}>Crie sua Chave de acesso!</Text>
                    <View style={SignUpStyles.search}><TextInput style={SignUpStyles.textInput} secureTextEntry placeholder="Nova Chave de Acesso" /></View>
                    <View style={SignUpStyles.search}><TextInput style={SignUpStyles.textInput} secureTextEntry placeholder="Confirme Chave de Acesso" /></View>
                    <ButtonNotIcon OnPress={ ()=> {return 'x'}} Title="Guardar"/>
        
            </View>



        </ImageBackground>
    );
};

export default SignUp;