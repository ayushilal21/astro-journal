
import {HoroscopeResponse, HoroscopeDay, ZodiacSign} from "@/models/Horoscope";
import HOROSCOPE_DATA from "@/assets/data/horoscopes";

const BASE_URL = 'https://aztro.sameerkumar.website';

export const getHoroscope = async (
    sign: ZodiacSign,
    day: HoroscopeDay
): Promise<HoroscopeResponse> => {
    try {
        const response = await fetch(`${BASE_URL}/?sign=${sign}&day=${day}`, {
            method: 'POST',
        });

        if (!response.ok) {
            throw new Error('API returned an error');
        }

        const data = await response.json();
        return {
            current_date: data.current_date,
            description: data.description,
        };
    } catch (error) {

        let current_date;
        const today = new Date();
        const signData = HOROSCOPE_DATA[sign];
        const localDescription = signData ? signData[day] : undefined;

        // const localDescription = HOROSCOPE_DATA[sign][day];

        if (day === 'today') {
            current_date = today.toDateString();
        } else if (day === 'tomorrow') {
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow?.getDate() + 1);
            current_date = tomorrow.toDateString();
        } else if (day === 'yesterday') {
            const yesterday = new Date(today);
            yesterday.setDate(yesterday?.getDate() - 1);
            current_date = yesterday.toDateString();
        } else {
            current_date = day; // assume custom string date is already formatted correctly
        }



        if (localDescription && current_date) {
            return {
                current_date: current_date,
                description: localDescription,
            };
        }

        throw new Error('Invalid sign or day');
    }
};
