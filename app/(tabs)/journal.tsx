import { Link } from "expo-router";
import {Image, Platform, ScrollView, Text, TextInput, TouchableOpacity, View} from "react-native";
import {Journal, JournalResponse} from "@/models/Journal";
import {getJournal, saveJournal} from "@/services/journalService";
import React, { useEffect, useState } from "react";
import {DaySelector} from "@/components/DaySelector";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";
import DateTimePicker from "@react-native-community/datetimepicker";

const JournalTab = ({ sign }: Journal) => {
    const [journal, setJournal] = useState<JournalResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [entryDate, setEntryDate] = useState<string>("today");
    const [jentryDate, setjentryDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [tempEntry, setTempEntry] = useState("");

    useEffect(() => {
        setLoading(true);
        if (!sign) {
            sign = 'aries'
        }
        const today = new Date();
        if (entryDate === 'today') {
            setEntryDate(today.toDateString());
        } else {
            const date = jentryDate?.toDateString();
            console.log(date)
            setEntryDate(date)
        }
        getJournal(entryDate)
            .then(setJournal)
            .catch((err: any) => {
                console.error(err);
            })
            .finally(() => setLoading(false));
        console.log(journal)
    }, [entryDate]);

    const loadJournal = async (date: string) => {
        setLoading(true);
        try {
            const data = await getJournal(date);
            setJournal(data);
            setTempEntry(data.entry);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        await saveJournal(entryDate, tempEntry);
        await loadJournal(entryDate);
        setIsEditing(false);
    };

    return (
        <View className="flex-1 bg-primary">
            <View className="p-4 rounded-xl bg-card/80">
                <Image source={images.bg} className="absolute w-full z-0" resizeMode="cover"/>
                <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
                <Text className="text-purple-200 text-lg font-semibold text-foreground mb-2">Select Journal Date</Text>
                <TouchableOpacity
                    onPress={() => setShowDatePicker(true)}
                    className="bg-purple-100 p-4 rounded-lg mb-4"
                >
                    <Text className="text-base">
                        {jentryDate.toDateString()}
                    </Text>
                </TouchableOpacity>
                {showDatePicker && (
                    <DateTimePicker
                        value={jentryDate}
                        mode="date"
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={(_, date) => {
                            if (date) setjentryDate(date);
                            setShowDatePicker(false);
                        }}
                        maximumDate={new Date()}
                    />
                )}
                <Text className=" text-accent font-bold mt-5 mb-1 text-2xl">
                    {journal?.day}
                </Text>
                {isEditing ? (
                    <TextInput
                        className="text-light-200 bg-light-700 p-2 rounded-md"
                        multiline
                        numberOfLines={6}
                        value={tempEntry}
                        onChangeText={setTempEntry}
                        placeholder="Write your journal entry..."
                    />
                ) : (
                    <Text className="text-xl font-bold mt-2 text-light-200" numberOfLines={6}>
                        {journal?.entry || "No journal entry found."}
                    </Text>
                )}

                {/* Action Buttons */}
                <View className="flex-row justify-between mt-4">
                    <TouchableOpacity
                        onPress={() => setShowDatePicker(true)}
                        className="bg-accent p-2 rounded-md"
                    >
                        <Text className="text-white font-semibold">Pick Date</Text>
                    </TouchableOpacity>

                    {isEditing ? (
                        <TouchableOpacity
                            onPress={handleSave}
                            className="bg-green-600 p-2 rounded-md ml-2"
                        >
                            <Text className="text-white font-semibold">Save</Text>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity
                            onPress={() => setIsEditing(true)}
                            className="bg-blue-600 p-2 rounded-md ml-2"
                        >
                            <Text className="text-white font-semibold">
                                {journal?.entry ? "Edit" : "Add"}
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );
};

export default JournalTab;
