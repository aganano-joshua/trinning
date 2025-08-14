import { View, Text, Image, Dimensions, Pressable } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';

const { width } = Dimensions.get("window")
const Onboarding = () => {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', flexDirection: "column", alignItems: 'center' }}>
      <View style={{ flex: 0.5, justifyContent: 'center', alignItems: 'flex-start' }}>
        <Image source={require("../assets/images/onboard.jpg")} width={width} />
      </View>
      <View style={{ justifyContent: 'center', alignItems: 'center', position: 'absolute', backgroundColor: "rgba(0,0,0,0.5)", width: "100%", height: "100%", flexDirection: "column" }}>
        <Text style={{ color: "white", fontWeight: "bold", fontSize: 40 }}>WELCOME TO</Text>
        <Text style={{ color: "white", fontWeight: "bold", fontSize: 30 }}>MY</Text>
        <Text style={{ color: "white", fontWeight: "bold", fontSize: 40 }}>MUSIC APP</Text>

        <View style={{ flexDirection: "column", justifyContent: 'center', alignItems: 'center', gap: 20, marginTop: 20 }}>
          <Pressable onPress={() => router.push("/Login")} style={{ backgroundColor: "white", padding: 10, borderRadius: 5, width: width - 30, alignItems: 'center' }}>
            <Text style={{ color: "black", fontWeight: "bold", fontSize: 20 }}>Log in</Text>
          </Pressable>
          <Pressable>
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 15 }}>Don't have an account <Text style={{ textDecorationLine: 'underline' }}>continue</Text></Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default Onboarding