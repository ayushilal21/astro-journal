import { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    Modal,
    Pressable,
} from 'react-native';
import { ZodiacDisplayNames, zodiacSigns, zodiacSign } from '@/models/Horoscope';

interface ZodiacSelectorProps {
    currentSign: zodiacSign;
    onSignChange: (sign: zodiacSign) => void;
}

export const ZodiacSelector = ({ currentSign, onSignChange }: ZodiacSelectorProps) => {
    const [modalVisible, setModalVisible] = useState(false);

    const handleSelect = (sign: zodiacSign) => {
        onSignChange(sign);
        setModalVisible(false);
    };

    return (
        <View className="w-full my-4">
            {/* Dropdown Button */}
            <TouchableOpacity
                className="bg-purple-100 px-4 py-3 rounded-lg border border-gray-300"
                onPress={() => setModalVisible(true)}
            >
                <Text className="text-base text-black">{ZodiacDisplayNames[currentSign]}</Text>
            </TouchableOpacity>

            {/* Modal for Zodiac Selection */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setModalVisible(false)}
            >
                <Pressable className="flex-1 justify-center items-center bg-black/40 px-4" onPress={() => setModalVisible(false)}>
                    <View className="bg-purple-100 rounded-xl w-full max-h-[60%] py-4 px-2">
                        <FlatList
                            data={zodiacSigns}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    className={`px-4 py-3 rounded-md ${
                                        item === currentSign ? 'bg-purple-200' : 'bg-transparent'
                                    }`}
                                    onPress={() => handleSelect(item)}
                                >
                                    <Text className="text-base text-black">{ZodiacDisplayNames[item]}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};
