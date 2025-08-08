import { View, Text, TextInput, ImageBackground } from "react-native";
import HomeStyles from "./styles";

import SigninStyles from "./styles";
import { ButtonNotIcon, LinkButton} from "../../components/Buttons/Buttons";


const SignIn = () => {
    return (

        <ImageBackground style={SigninStyles.container} source={require("../../assets/start.png")} resizeMode="cover" >

             <View style={HomeStyles.header}>
                    <Text style={HomeStyles.title}>Digite sua senha de acesso!</Text>
                    <View style={HomeStyles.search}><TextInput style={SigninStyles.textInput} secureTextEntry placeholder="Chave de Acesso" /></View>
                    <ButtonNotIcon OnPress={ ()=> {return 'x'}} Title="Entrar"/>
                    <LinkButton OnPress={ ()=> {return 'x'}} Title="Perdeu a Chave de Acesso?"/>
            </View>



        </ImageBackground>
    );
};

export default SignIn;