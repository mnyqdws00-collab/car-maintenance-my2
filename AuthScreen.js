import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';
export default function AuthScreen() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [isRegister, setIsRegister] = useState(false);
  const handleAuth = async () => {
    try { if (isRegister) { await createUserWithEmailAndPassword(auth, email, password); Alert.alert('הצלחה', 'החשבון נוצר בהצלחה'); } else { await signInWithEmailAndPassword(auth, email, password); Alert.alert('הצלחה', 'התחברת בהצלחה'); } } catch (error) { Alert.alert('שגיאה', error.message); }
  };
  return (<View style={styles.container}>
    <Text style={styles.title}>{isRegister ? 'הרשמה' : 'התחברות'}</Text>
    <TextInput style={styles.input} placeholder="אימייל" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
    <TextInput style={styles.input} placeholder="סיסמה" value={password} onChangeText={setPassword} secureTextEntry />
    <TouchableOpacity style={styles.button} onPress={handleAuth}><Text style={styles.buttonText}>{isRegister ? 'צור חשבון' : 'התחבר'}</Text></TouchableOpacity>
    <TouchableOpacity onPress={() => setIsRegister(!isRegister)}><Text style={styles.switchText}>{isRegister ? 'כבר יש לך חשבון? התחבר' : 'אין לך חשבון? הירשם'}</Text></TouchableOpacity>
  </View>);
}
const styles = StyleSheet.create({container:{flex:1,justifyContent:'center',padding:20,backgroundColor:'#F3F4F6'},title:{fontSize:26,fontWeight:'bold',marginBottom:20,textAlign:'center'},input:{backgroundColor:'white',padding:14,borderRadius:14,marginBottom:12,textAlign:'right'},button:{backgroundColor:'#1E40AF',padding:14,borderRadius:14,marginTop:10},buttonText:{color:'white',fontSize:18,textAlign:'center'},switchText:{marginTop:15,color:'#1E40AF',textAlign:'center'}});
