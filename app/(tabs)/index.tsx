import "../globals.css"
import {
    View,
    Text,
    ActivityIndicator,
    ScrollView,
    Image,
    FlatList,
} from "react-native";
import { Link } from "expo-router";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";
import { useRouter } from "expo-router";

import HoroscopeCard from "@/components/HoroscopeCard";
import JournalCard from "@/components/JournalCard";
import {Dashboard} from "@/constants/strings";

export default function Index() {
    const router = useRouter();

    return (
        <View className="flex-1 bg-primary">
            <Image source={images.bg} className="absolute w-full z-0" resizeMode="cover"/>
            <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
            <ScrollView
                className="flex-1 px-5"
                showsVerticalScrollIndicator={ false }
                contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
            >
                <View className="mt-10">
                    <Text className=" text-accent font-bold mt-5 mb-3 text-4xl">
                        {Dashboard.horoscope}
                    </Text>
                    <HoroscopeCard sign="aries" day="today" />
                    <Text className=" text-accent font-bold mt-5 mb-3 text-4xl">
                        {Dashboard.journal}
                    </Text>
                    <JournalCard sign="aries" day="today"/>
                </View>
            </ScrollView>
        </View>
    );
}