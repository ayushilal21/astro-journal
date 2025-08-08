export interface HoroscopeResponse {
    current_date: string;
    description: string;
}

export interface Horoscope {
    sign: ZodiacSign;
    day?: HoroscopeDay;
}

export type ZodiacSign =
    | 'aries' | 'taurus' | 'gemini' | 'cancer' | 'leo' | 'virgo'
    | 'libra' | 'scorpio' | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export const zodiacSigns = [
    'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
    'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'
] as const;

export type HoroscopeDay = 'yesterday' | 'today' | 'tomorrow';
export const horoscopeDays = ['yesterday', 'today', 'tomorrow'] as const;

export type horoscopeDay = typeof horoscopeDays[number];

export const DayDisplayNames: Record<HoroscopeDay, string> = {
    yesterday: 'Yesterday',
    today: 'Today',
    tomorrow: 'Tomorrow',
};


export type zodiacSign = typeof zodiacSigns[number];

export type HoroscopeDataType = {
    [key in ZodiacSign]: {
        [day in HoroscopeDay]: string;
    };
};

export const ZodiacDisplayNames: Record<ZodiacSign, string> = {
    aries: 'Aries ♈',
    taurus: 'Taurus ♉',
    gemini: 'Gemini ♊',
    cancer: 'Cancer ♋',
    leo: 'Leo ♌',
    virgo: 'Virgo ♍',
    libra: 'Libra ♎',
    scorpio: 'Scorpio ♏',
    sagittarius: 'Sagittarius ♐',
    capricorn: 'Capricorn ♑',
    aquarius: 'Aquarius ♒',
    pisces: 'Pisces ♓'
};