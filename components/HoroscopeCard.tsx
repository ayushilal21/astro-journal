import { Link } from "expo-router";
import {Image, ScrollView, Text, TouchableOpacity, View} from "react-native";
import { Horoscope, HoroscopeResponse } from "@/models/Horoscope";
import { getHoroscope } from "@/services/horoscopeService";
import { useEffect, useState } from "react";
import {DaySelector} from "@/components/DaySelector";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";

const HoroscopeCard = ({ sign }: Horoscope) => {
    const [horoscope, setHoroscope] = useState<HoroscopeResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedDay, setSelectedDay] = useState<'yesterday' | 'today' | 'tomorrow'>('today');

    useEffect(() => {
        setLoading(true);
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
                <Text className=" text-accent font-bold mt-5 mb-1 text-lg">
                    {horoscope?.current_date}
                </Text>
                <Text className="text-sm font-bold mt-2 text-light-200" numberOfLines={2}>
                    {horoscope?.description}
                </Text>
            </View>
        </View>
    );
};

export default HoroscopeCard;
