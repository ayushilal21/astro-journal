import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {useLocalSearchParams} from "expo-router";

const HoroscopeDetails = () => {
    const { id } = useLocalSearchParams()
    return (
        <View>
            <Text>Horoscope details: {id}</Text>
        </View>
    )
}
export default HoroscopeDetails
const styles = StyleSheet.create({})
