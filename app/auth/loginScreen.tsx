import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {AuthProvider, useAuth} from '@/hooks/useAuth';
import { useRouter } from "expo-router";

const LoginScreen = () => {
    const { login, loading, error } = useAuth();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Missing Fields', 'Please enter both email and password');
            return;
        }

        router.push('/(tabs)');

        // try {
        //     await login(email, password);
        //     // Navigation will automatically happen if context handles routing on auth
        // } catch (err) {
        //     console.error("Login failed", err);
        // }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            className="flex-1 justify-center items-center bg-primary px-5"
        >
            <Text className="text-3xl font-bold text-accent mb-8">Welcome Back 🌙</Text>

            <TextInput
                placeholder="Email"
                placeholderTextColor="#ccc"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                className="w-full bg-white p-4 mb-4 rounded-lg text-base"
            />

            <TextInput
                placeholder="Password"
                placeholderTextColor="#ccc"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                className="w-full bg-white p-4 mb-4 rounded-lg text-base"
            />

            {error && <Text className="text-red-500 mb-4">{error}</Text>}

            <TouchableOpacity
                onPress={handleLogin}
                disabled={loading}
                className="bg-accent w-full p-4 rounded-lg items-center"
            >
                <Text className="text-white font-semibold text-base">
                    {loading ? 'Logging in...' : 'Login'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => {
                    router.push("/auth/registrationScreen");
                }}
                className="mt-4"
            >
                <Text className="text-sm text-gray-100">
                    Don't have an account? <Text className="text-accent">Sign up</Text>
                </Text>
            </TouchableOpacity>
        </KeyboardAvoidingView>
    );
};

export default LoginScreen;
