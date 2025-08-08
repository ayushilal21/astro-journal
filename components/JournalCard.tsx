import { View, Text, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Journal } from '@/models/Journal';

interface JournalEntry {
    current_date: string;
    entry: string;
}

const JournalCard = ({ day = 'today' }: Journal) => {
    const [journal, setJournal] = useState<JournalEntry | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJournalEntry = async () => {
            try {
                const key = `journal_${day}`; // e.g., journal_today, journal_2025-08-07
                const value = await AsyncStorage.getItem(key);
                if (value) {
                    const parsed: JournalEntry = JSON.parse(value);
                    setJournal(parsed);
                }
            } catch (error) {
                console.error("Error reading journal entry:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchJournalEntry();
    }, [day]);

    if (loading) {
        return (
            <View className="px-2 py-1 rounded-full">
                <ActivityIndicator size="small" color="#ffffff" />
            </View>
        );
    }

    if (!journal) {
        return (
            <View className="px-2 py-1 rounded-full">
                <Text className="text-white text-base">No journal entry for {day}.</Text>
            </View>
        );
    }

    return (
        <View className="px-2 py-1 rounded-full">
            <Text className="font-medium text-white text-xl">{journal.current_date}</Text>
            <Text className="text-sm font-bold mt-2 text-light-200" numberOfLines={2}>
                {journal.entry}
            </Text>
        </View>
    );
};

export default JournalCard;
