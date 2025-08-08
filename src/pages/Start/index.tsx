import { View, Text, ImageBackground, TouchableOpacity } from "react-native";
import StartStyles from "./styles";
import { ArrowRightIcon } from "phosphor-react-native";


const LetStart = () => {
    return (
    <ImageBackground style={StartStyles.container} source={require("../../assets/start.png")} resizeMode="cover" >


        <View style={StartStyles.content}>
            <Text style={StartStyles.title}>Gerencie suas Tarefa de Forma Rápida</Text>
            <Text style={StartStyles.description}>Este produto é uma ferramenta para te ajudar a gerenciar suas tarefa de maneira organizada e rapida em formas de projecto!</Text>
            <TouchableOpacity style={StartStyles.buttonStart}>

                <Text style={StartStyles.buttonText}>Vamos lá</Text>
                <ArrowRightIcon size={25} color="#fff" weight="bold" />
                
            </TouchableOpacity>
        </View>


    </ImageBackground>
    );
};

export default LetStart;