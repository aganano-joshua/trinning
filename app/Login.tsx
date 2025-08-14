import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import HeaderComponent from '@/components/HeaderComponent'
import BackButton from '@/components/ui/BackButton'
import { useRouter } from 'expo-router'

const Login = () => {
  const router = useRouter();
  return (
    <SafeAreaView>
      <HeaderComponent BackButton={<BackButton/>} BackButtonLogic={() => router.back()}/>
    </SafeAreaView>
  )
}

export default Login