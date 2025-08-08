import {
    Alert,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { icons } from "@/constants/icons";
import {images} from "@/constants/images";
import {User} from "@/constants/strings";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import {useContext} from "react";

const Profile = () => {
    const navigation = useNavigation();


    const handleLogout = async () => {
        const handleLogout = async () => {

    }};

    return (
        <View className="flex-1 bg-primary">
            <Image source={images.bg} className="absolute w-full z-0" resizeMode="cover"/>
            <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
            <ScrollView
                className="flex-1 px-5"
                showsVerticalScrollIndicator={ false }
                contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
            >
                <View className="flex flex-row items-center justify-between mt-5">
                    <Text className=" text-accent font-bold mt-5 mb-3 text-4xl">
                        {User?.name ?? "Guest"}
                    </Text>
                    <TouchableOpacity className="">
                        <Image source={icons.edit} resizeMode="cover" />
                    </TouchableOpacity>
                </View>
                <Text className=" text-accent font-bold mt-5 mb-1 text-lg">
                    Sign: {User?.sign ?? "Guest"}
                </Text>
                <Text className=" text-accent font-bold mt-1 mb-1 text-lg">
                    Date of birth: {User?.bDate ?? "Guest"}
                </Text>
                <TouchableOpacity onPress={handleLogout} className="mt-5 bg-secondary px-4 py-3 rounded-xl self-start">
                    <Text className="text-white font-semibold">Logout</Text>
                </TouchableOpacity>
            </ScrollView>

        </View>
    );
};

export default Profile;