import { useRouter } from "expo-router";
import { Formik } from "formik";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View,Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import logo from "../../assets/images/dinetimelogo.png";
import entryImg from "../../assets/images/Frame.png";
import { validationSchema } from "../../utils/authSchema";
import {createUserWithEmailAndPassword, getAuth} from "firebase/auth"
import { doc, getFirestore, setDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage"

const Signup = () => {
  const router = useRouter()
  const auth = getAuth()
  const db = getFirestore()

    const handleGuest = async()=>{
    await AsyncStorage.setItem("isGuest","true");
    router.push("/home")
  }

  const handleSignup = async(values)=>{
  try {
    const userCrendentials = await createUserWithEmailAndPassword(
auth,values.email,values.password
    )
    const user = userCrendentials.user;
    await setDoc(doc(db,"users",user.uid),{
      email:values.email,
      createdAt: new Date()
    });
    await AsyncStorage.setItem("userEmail",values.email)
    await AsyncStorage.setItem("isGuest","false")

    router.push("/home")
    
  } catch (error) {
    if(error.code ==="auth/email-already-in-use"){
    Alert.alert(
      "Signup failed",
      "This email adress is already in use.Please use a diffrent email.",[{text:"OK"}]
    );
    }
    else{
       Alert.alert(
      "Signup error",
      "An unexpected error occurred.Please try again later",[{text:"OK"}]
    );
    }
  }
  };

  return (
   <SafeAreaView className={`bg-[#2b2b2b]`}>
      <ScrollView contentContainerStyle={{height:"100%"}}>
<View className="m-2 flex  items-center">
  <Image source={logo} style={{width:240,height:150}}/>
  <Text className="text-2xl text-white font-bold">
  
    </Text>
<View className="w-5/6">
 <Formik 
 initialValues={{email:"",password:""}}
  validationSchema={validationSchema} 
  onSubmit={handleSignup}>
    {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
      })=>(
        <View className="w-full flex gap-2">
            <Text className="text-[#f49b33] text-xl">
                 Email
            </Text>
            <TextInput
            className="h-12 border border-white text-white rounded px-2"
            keyboardType="email-address" onChangeText={handleChange("email")} value={values.email} onBlur={handleBlur("email")}/>
            {touched.email && errors.email && ( <Text className="text-red-500 text-xs mb-2">{errors.email}</Text>)}
                        <Text className="text-[#f49b33] text-xl mt-4 mb-2">
                 Password
            </Text>
            <TextInput
            className="h-12 border border-white text-white rounded px-2"
            secureTextEntry onChangeText={handleChange("password")} value={values.password} onBlur={handleBlur("password")}/>
            {touched.password && errors.password && ( <Text className="text-red-700 text-sm mb-2">{errors.password}</Text>)}

             <TouchableOpacity onPress={handleSubmit} className="p-2 my-2 bg-[#f49b33] text-black rounded-lg">
      <Text className="text-xl font-semibold text-center">
        Sign Up
      </Text>
    </TouchableOpacity>
        </View>
  )}
 </Formik>
 <View className="flex justify-center items-center">

  
   <TouchableOpacity
    className="flex flex-row justify-center items-center mt-4"
    onPress={()=>router.push("/signin")}>
      <Text className="text-white font-semibold">
        Already a user? {" "}
      </Text>
      <Text className="text-2xl font-semibold underline text-[#f49b33]">Sign In</Text>
    </TouchableOpacity>
  <Text className="text-center text-lg font-semibold mb-4 text-white">
      <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24"/> or {" "}
      <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24"/> 
    </Text>

       <TouchableOpacity
    className="flex flex-row justify-center items-center mb-4"
    onPress={handleGuest}>
      <Text className="text-white font-semibold">
        Be a 
      </Text>
      <Text className="text-2xl font-semibold underline text-[#f49b33]">{" "}Guest User</Text>
    </TouchableOpacity>

 </View>
</View>
    
</View>

<View className="flex-1">
   <Image source={entryImg} className="w-full h-full" resizeMode="contain"/>
</View>
   
      </ScrollView>

    </SafeAreaView>
  );
};

export default Signup