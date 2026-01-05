import React,{useState,useMemo} from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
export default function AddFuelScreen({ route, navigation }) {
  const { vehicle, lastFuel } = route.params||{};
  const [date,setDate]=useState(''); const [km,setKm]=useState(''); const [liters,setLiters]=useState(''); const [cost,setCost]=useState(''); const [notes,setNotes]=useState('');
  const computed=useMemo(()=>{const kmNum=Number(km);const litersNum=Number(liters);const costNum=Number(cost);if(!kmNum||!litersNum||!lastFuel?.km)return null;const distance=kmNum-lastFuel.km;if(distance<=0)return null;const kmPerLiter=distance/litersNum;const costPerKm=costNum?costNum/distance:null;return {distance,kmPerLiter,costPerKm};},[km,liters,cost,lastFuel]);
  const handleSave=()=>{const payload={date,km,liters,cost,notes};console.log('Saving fuel:',payload);alert('התדלוק נשמר וחושב למדדים');navigation.goBack();};
  return (<View style={styles.container}>
    <Text style={styles.title}>הוסף תדלוק</Text>{vehicle&&(<Text style={styles.subtitle}>{vehicle.make} {vehicle.model} • {vehicle.year}</Text>)}
    <TextInput style={styles.input} placeholder="תאריך (YYYY-MM-DD)" value={date} onChangeText={setDate}/>
    <TextInput style={styles.input} placeholder="ק"מ" value={km} onChangeText={setKm} keyboardType="numeric"/>
    <TextInput style={styles.input} placeholder="ליטרים" value={liters} onChangeText={setLiters} keyboardType="numeric"/>
    <TextInput style={styles.input} placeholder="סכום (₪)" value={cost} onChangeText={setCost} keyboardType="numeric"/>
    <TextInput style={[styles.input,styles.textArea]} placeholder="הערות (אופציונלי)" value={notes} onChangeText={setNotes} multiline/>
    {computed&&(<View style={styles.metrics}>
      <Text style={styles.metric}>מרחק מאז תדלוק קודם: {computed.distance.toLocaleString()} ק"מ</Text>
      <Text style={styles.metric}>צריכה: {computed.kmPerLiter.toFixed(2)} ק"מ/ל'</Text>
      {computed.costPerKm!==null&&(<Text style={styles.metric}>עלות לק"מ: ₪{computed.costPerKm.toFixed(2)}</Text>)}
    </View>)}
    <Button title="שמור תדלוק" onPress={handleSave} color="#10B981"/>
  </View>);
}
const styles = StyleSheet.create({container:{flex:1,padding:20,backgroundColor:'#F3F4F6'},title:{fontSize:22,fontWeight:'bold',marginBottom:5,textAlign:'right'},subtitle:{fontSize:14,color:'#6B7280',marginBottom:15,textAlign:'right'},input:{backgroundColor:'white',padding:12,borderRadius:12,marginBottom:10,textAlign:'right'},textArea:{height:80},metrics:{backgroundColor:'#ECFEFF',padding:12,borderRadius:12,marginVertical:10},metric:{fontSize:14,marginBottom:4,textAlign:'right'}});
