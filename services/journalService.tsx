// services/journalService.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { JournalResponse } from "@/models/Journal";

const JOURNAL_KEY_PREFIX = "journal:";

export const getJournal = async (date: string): Promise<JournalResponse> => {
    const key = `${JOURNAL_KEY_PREFIX}${date}`;
    const json = await AsyncStorage.getItem(key);

    if (json) {
        return JSON.parse(json);
    } else {
        // return empty journal if not found
        return {
            day: date,
            entry: `No journal entry for ${date}`,
        };
    }
};

export const saveJournal = async (date: string, entry: string): Promise<void> => {
    const key = `${JOURNAL_KEY_PREFIX}${date}`;
    const data = {
        day: date,
        entry,
    };
    await AsyncStorage.setItem(key, JSON.stringify(data));
};
