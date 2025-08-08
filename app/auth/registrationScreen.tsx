import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    Platform,
    ScrollView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useAuth } from '@/hooks/useAuth';
import { ZodiacSelector } from '@/components/ZodiacSelector';
import { zodiacSign } from '@/models/Horoscope';
import {useRouter} from "expo-router";

const Register = () => {
    const router = useRouter();
    const { register, loading, error } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [birthDate, setBirthDate] = useState(new Date());
    const [zodiac, setZodiac] = useState<zodiacSign>('aries');
    const [showDatePicker, setShowDatePicker] = useState(false);

    const handleRegister = async () => {
        if (!email || !password || !name || !birthDate || !zodiac) {
            Alert.alert('Incomplete', 'Please fill in all fields');
            return;
        }

        try {
            await register(
                email.trim(),
                password.trim(),
                name.trim(),
                zodiac,
                birthDate.toISOString()
            );
            Alert.alert('Success', 'Registered successfully!');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <ScrollView
            className="flex-1 bg-primary px-6 pt-12"
            contentContainerStyle={{ paddingBottom: 60 }}
        >
            <Text className="text-3xl font-bold text-accent py-4 mb-6">Create Account 🌟</Text>

            <TextInput
                placeholder="Name"
                placeholderTextColor="#151312"
                value={name}
                onChangeText={setName}
                className="bg-purple-100 text p-4 mb-4 rounded-lg text-base"
            />

            <TextInput
                placeholder="Email"
                placeholderTextColor="#151312"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                className="bg-purple-100 p-4 mb-4 rounded-lg text-base"
            />

            <TextInput
                placeholder="Password"
                placeholderTextColor="#151312"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                className="bg-purple-100 p-4 mb-4 rounded-lg text-base"
            />

            <Text className="text-purple-200 text-lg font-semibold text-foreground mb-2">Select Birth Date</Text>
            <TouchableOpacity
                onPress={() => setShowDatePicker(true)}
                className="bg-purple-100 p-4 rounded-lg mb-4"
            >
                <Text className="text-base">
                    {birthDate.toDateString()}
                </Text>
            </TouchableOpacity>

            {showDatePicker && (
                <DateTimePicker
                    value={birthDate}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={(_, date) => {
                        if (date) setBirthDate(date);
                        setShowDatePicker(false);
                    }}
                    maximumDate={new Date()}
                />
            )}

            <Text className="text-purple-200 text-lg font-semibold text-foreground mb-2">Select Zodiac Sign</Text>
            <View className="mb-4">
                <ZodiacSelector currentSign={zodiac} onSignChange={setZodiac} />
            </View>

            {error && <Text className="text-red-500 mb-4">{error}</Text>}

            <TouchableOpacity
                onPress={handleRegister}
                disabled={loading}
                className="bg-accent p-4 rounded-lg items-center"
            >
                <Text className="font-semibold text-base">
                    {loading ? 'Registering...' : 'Register'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => router.replace("/auth/loginScreen")}
                className="mt-4"
            >
                <Text className="text-sm text-purple-100">
                    Already have an account? <Text className="text-accent">Log in</Text>
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default Register;
