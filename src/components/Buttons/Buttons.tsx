import { ArrowRightIcon } from "phosphor-react-native";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import ButtonsStyles from "./ButtonsStyles";

interface IButtons {
    Title?: string,
    OnPress: ()=>void
}

export const ButtonWithIcon  = (props:IButtons) =>{

return (

<TouchableOpacity style={ButtonsStyles.buttonStart} onPress={()=>props.OnPress()}>

<Text style={ButtonsStyles.buttonText}>{props.Title ||'Vamos-lá'}</Text>
<ArrowRightIcon size={25} color="#fff" weight="bold" />

</TouchableOpacity>

)


}
export const ButtonNotIcon  = (props:IButtons) =>{

    return (
    
    <TouchableOpacity style={ButtonsStyles.buttonStart} onPress={()=>props.OnPress()}>
    
    <Text style={ButtonsStyles.buttonNoIconText }>{props.Title ||'Vamos-lá'}</Text>
    
    </TouchableOpacity>
    
    )
    
    
}
export const LinkButton  = (props:IButtons) =>{

    return (
    
    <TouchableOpacity style={ButtonsStyles.linkButton} onPress={()=>props.OnPress()}>
    
    <Text style={ButtonsStyles.linkButtonText }>{props.Title ||'Vamos-lá'}</Text>
    
    </TouchableOpacity>
    
    )
    
    
}

