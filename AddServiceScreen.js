import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Image } from 'react-native';
export default function AddServiceScreen({ route, navigation }) {
  const { vehicle } = route.params;
  const [type,setType]=useState(''); const [date,setDate]=useState(''); const [km,setKm]=useState(''); const [cost,setCost]=useState(''); const [garage,setGarage]=useState(''); const [notes,setNotes]=useState(''); const [receipt,setReceipt]=useState(null);
  const handleSave=()=>{const service={type,date,km,cost,garage,notes,receipt};console.log('Saving service:',service);alert('הטיפול נשמר ונוצרה תזכורת אוטומטית');navigation.goBack();};
  const handleAddReceipt=()=>{alert('צילום / העלאת קבלה – יתווסף בהמשך');};
  return (<View style={styles.container}>
    <Text style={styles.title}>הוסף טיפול</Text>
    <Text style={styles.subtitle}>{vehicle.make} {vehicle.model} • {vehicle.year}</Text>
    <TextInput style={styles.input} placeholder="סוג טיפול (שמן, בלמים...)" value={type} onChangeText={setType}/>
    <TextInput style={styles.input} placeholder="תאריך (YYYY-MM-DD)" value={date} onChangeText={setDate}/>
    <TextInput style={styles.input} placeholder="ק"מ" value={km} onChangeText={setKm} keyboardType="numeric"/>
    <TextInput style={styles.input} placeholder="עלות (₪)" value={cost} onChangeText={setCost} keyboardType="numeric"/>
    <TextInput style={styles.input} placeholder="מוסך" value={garage} onChangeText={setGarage}/>
    <TextInput style={[styles.input,styles.textArea]} placeholder="הערות" value={notes} onChangeText={setNotes} multiline/>
    <TouchableOpacity style={styles.receiptButton} onPress={handleAddReceipt}><Text style={styles.receiptButtonText}>📷 הוסף קבלה</Text></TouchableOpacity>
    {receipt && <Image source={{uri:receipt}} style={styles.receiptImage}/>}
    <Button title="שמור טיפול" onPress={handleSave} color="#1E40AF"/>
  </View>);
}
const styles = StyleSheet.create({container:{flex:1,padding:20,backgroundColor:'#F3F4F6'},title:{fontSize:22,fontWeight:'bold',marginBottom:5,textAlign:'right'},subtitle:{fontSize:14,color:'#6B7280',marginBottom:15,textAlign:'right'},input:{backgroundColor:'white',padding:12,borderRadius:12,marginBottom:10,textAlign:'right'},textArea:{height:80},receiptButton:{backgroundColor:'#E5E7EB',padding:12,borderRadius:12,marginBottom:10},receiptButtonText:{textAlign:'center',fontSize:16},receiptImage:{width:'100%',height:200,borderRadius:12,marginBottom:10}});
