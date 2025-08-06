import { View, Text, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { getAuth, signOut } from 'firebase/auth';

const Profile = () => {
  const router = useRouter()
  const auth = getAuth()
  const [userEmail,setUserEmail]  =  useState(null);

  useEffect(()=>{
const fetchUesrEmail = async()=>{
  const email = await AsyncStorage.getItem("userEmail")
  setUserEmail(email)
} 
fetchUesrEmail();
  },[])

  const handleLogout = async()=>{
     try {
      await signOut(auth)
      await AsyncStorage.removeItem("userEmail")
      setUserEmail(null)
      Alert.alert("Logged Out")
      router.push("/signin")
     } catch (error) {
      Alert.alert("Logged error","Error while logging out")
      
     }
  }
  const handleSignup = ()=>{
 router.push("/signup")
  }
  return (
    <View className="flex-1 justify-center items-center bg-[#2b2b2b]">
      <Text className="text-xl text-[#f49b33] font-semibold mb-3">User Profile</Text>
      {
        userEmail ? (<>
        <Text className="text-white text-lg mb-6">Email: {userEmail}</Text>
        
           <TouchableOpacity onPress={handleLogout} className="p-2 my-2 bg-[#f49b33] text-black rounded-lg">
      <Text className="text-xl font-semibold text-center">
        Logout
      </Text>
    </TouchableOpacity>

        </>
        ) : (<>
        
           <TouchableOpacity onPress={handleSignup} className="p-2 my-2 bg-[#f49b33] text-black rounded-lg">
      <Text className="text-xl font-semibold text-center">
        Sign Up
      </Text>
    </TouchableOpacity>

        </>)
      }
    </View>
  )
}

export default Profile