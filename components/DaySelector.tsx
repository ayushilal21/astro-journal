import { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    Modal,
    Pressable,
} from 'react-native';
import { DayDisplayNames, horoscopeDays, horoscopeDay } from '@/models/Horoscope';

interface DaySelectorProps {
    currentDay: horoscopeDay;
    onDayChange: (day: horoscopeDay) => void;
}

export const DaySelector = ({ currentDay, onDayChange }: DaySelectorProps) => {
    const [modalVisible, setModalVisible] = useState(false);

    const handleSelect = (day: horoscopeDay) => {
        onDayChange(day);
        setModalVisible(false);
    };

    return (
        <View className="w-full my-4">
            {/* Dropdown Button */}
            <TouchableOpacity
                className="bg-purple-100 px-4 py-3 rounded-lg border border-gray-300"
                onPress={() => setModalVisible(true)}
            >
                <Text className="text-base text-secondary">{DayDisplayNames[currentDay]}</Text>
            </TouchableOpacity>

            {/* Modal for Day Selection */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setModalVisible(false)}
            >
                <Pressable className="flex-1 justify-center items-center bg-primary/40 px-4" onPress={() => setModalVisible(false)}>
                    <View className="bg-purple-100 rounded-xl w-full max-h-[40%] py-4 px-2">
                        <FlatList
                            data={horoscopeDays}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    className={`px-4 py-3 rounded-md ${
                                        item === currentDay ? 'bg-purple-300' : 'bg-transparent'
                                    }`}
                                    onPress={() => handleSelect(item)}
                                >
                                    <Text className="text-base text-black">{DayDisplayNames[item]}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};
