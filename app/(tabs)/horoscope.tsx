import { Link } from "expo-router";
import {Image, ScrollView, Text, TouchableOpacity, View} from "react-native";
import {Horoscope, horoscopeDay, HoroscopeResponse} from "@/models/Horoscope";
import { getHoroscope } from "@/services/horoscopeService";
import { useEffect, useState } from "react";
import {DaySelector} from "@/components/DaySelector";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";

const HoroscopeTab = ({ sign }: Horoscope) => {
    const [horoscope, setHoroscope] = useState<HoroscopeResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedDay, setSelectedDay] = useState<horoscopeDay>('today');

    useEffect(() => {
        setLoading(true);
        if (!sign) {
            sign = 'aries'
        }
        getHoroscope(sign, selectedDay)
            .then(setHoroscope)
            .catch((err) => {
                console.error(err);
            })
            .finally(() => setLoading(false));

    }, [sign, selectedDay]);

    return (
        <View className="flex-1 bg-primary">
            <View className="p-4 rounded-xl bg-card/80">
                <Image source={images.bg} className="absolute w-full z-0" resizeMode="cover"/>
                <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
                <View className="mb-4">
                    <DaySelector currentDay={selectedDay} onDayChange={setSelectedDay}/>
                </View>
                <Text className=" text-accent font-bold mt-5 mb-1 text-2xl">
                    {horoscope?.current_date}
                </Text>
                <Text className="text-xl font-bold mt-2 text-light-200" numberOfLines={2}>
                    {horoscope?.description}
                </Text>
            </View>
        </View>
    );
};

export default HoroscopeTab;
