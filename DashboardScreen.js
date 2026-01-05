import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
export default function DashboardScreen({ navigation }) {
  const reminders = [{ id: '1', text: 'החלפת שמן בעוד 1,200 ק"מ', level: 'info' },{ id: '2', text: 'עבר זמן טיפול בלמים', level: 'danger' }];
  const summary = { monthCost: 1250, alerts: 1 };
  return (<ScrollView style={styles.container}>
    <Text style={styles.title}>דשבורד</Text>
    <View style={styles.card}><Text style={styles.cardTitle}>תזכורות וחריגות</Text>{reminders.map(r => (<Text key={r.id} style={[styles.reminder,r.level==='danger'&&styles.danger]}>{r.text}</Text>))}</View>
    <View style={styles.card}><Text style={styles.cardTitle}>סיכום חודשי</Text><Text style={styles.metric}>💸 הוצאות החודש: ₪{summary.monthCost.toLocaleString()}</Text><Text style={styles.metric}>🔔 חריגות פעילות: {summary.alerts}</Text></View>
    <View style={styles.actions}>
      <TouchableOpacity style={styles.actionBtn} onPress={()=>navigation.navigate('AddService')}><Text style={styles.actionText}>➕ הוסף טיפול</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.actionBtn,styles.green]} onPress={()=>navigation.navigate('AddFuel')}><Text style={styles.actionText}>⛽ הוסף תדלוק</Text></TouchableOpacity>
    </View>
  </ScrollView>);
}
const styles = StyleSheet.create({container:{flex:1,padding:20,backgroundColor:'#F3F4F6'},title:{fontSize:24,fontWeight:'bold',marginBottom:15,textAlign:'right'},card:{backgroundColor:'white',padding:15,borderRadius:14,marginBottom:15},cardTitle:{fontSize:18,fontWeight:'bold',marginBottom:10,textAlign:'right'},reminder:{fontSize:14,marginBottom:6,textAlign:'right'},danger:{color:'#DC2626',fontWeight:'bold'},metric:{fontSize:15,marginBottom:6,textAlign:'right'},actions:{flexDirection:'row-reverse',gap:10},actionBtn:{flex:1,backgroundColor:'#1E40AF',padding:14,borderRadius:14},green:{backgroundColor:'#10B981'},actionText:{color:'white',textAlign:'center',fontSize:16}});
