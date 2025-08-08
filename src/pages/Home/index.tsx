import { View, Text, TextInput } from "react-native";
import HomeStyles from "./styles";
import { MagnifyingGlassIcon } from "phosphor-react-native";


const Home = () => {
    return (
        <View style={HomeStyles.container}>

             <View style={HomeStyles.header}>
                    <Text style={HomeStyles.title}>O que você quer assistir hoje?</Text>
                    <View style={HomeStyles.search}>
                        <TextInput placeholder="Pesquisar" />
                        <MagnifyingGlassIcon size={24} color="#fff" />
                    </View>
            </View>



    </View>
    );
};

export default Home;