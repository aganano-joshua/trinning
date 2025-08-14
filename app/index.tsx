import { View, Text, Image, Dimensions, Pressable, ActivityIndicator } from 'react-native'
import { useRouter } from 'expo-router';
import { useEffect } from 'react';

const Index = () => {
    const router = useRouter();

    useEffect(() => {
        // Small delay to ensure navigation is ready
        const timer = setTimeout(() => {
            router.replace("/Onboarding");
        }, 100);

        return () => clearTimeout(timer);
    }, []);
    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#fff'
        }}>
            <ActivityIndicator size="large" color="#0000ff" />
            {/* <Text style={{ marginTop: 20 }}>Loading...</Text> */}
        </View>
    );
}

export default Index