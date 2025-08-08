// app/splash.tsx
import { useEffect } from "react";
import {View, Text, ActivityIndicator, Image} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {images} from "@/constants/images";

export default function Splash() {
    const router = useRouter();

    useEffect(() => {
        const checkLoginStatus = async () => {
            try {
                const token = await AsyncStorage.getItem("userToken");
                if (token) {
                    // Navigate to home/tabs if logged in
                    router.replace("/(tabs)");
                } else {
                    // Navigate to login screen if not logged in
                    router.replace("/auth/loginScreen");
                }
            } catch (e) {
                console.error("Error checking auth status", e);
                router.replace("/auth/loginScreen");
            }
        };

        // Simulate splash delay
        setTimeout(() => {
            checkLoginStatus();
        }, 1500); // 1.5 seconds splash
    }, []);

    return (
        <View className="flex-1 justify-center items-center bg-primary">
            <Image source={images.astroj} className="w-52 h-52 mt-20 mb-5 mx-auto" />
            <Text className="text-2xl text-accent">Astro Journal</Text>
            <ActivityIndicator size="large" />
        </View>
    );
}
