
import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView,
  TouchableOpacity, StyleSheet
} from 'react-native';

const vehicles = [
  { name: 'Bike', icon: '🏍️', rate: 12, base: 35 },
  { name: 'CNG', icon: '🛺', rate: 18, base: 60 },
  { name: 'Private Car', icon: '🚗', rate: 25, base: 100 },
  { name: 'ছোট পিকআপ', icon: '🛻', rate: 30, base: 250 },
  { name: 'মাঝারি ট্রাক', icon: '🚚', rate: 45, base: 500 },
  { name: 'বড় ট্রাক', icon: '🚛', rate: 65, base: 900 }
];

export default function App() {
  const [from, setFrom] = useState('ধানমন্ডি, ঢাকা');
  const [to, setTo] = useState('');
  const [distance, setDistance] = useState('5');
  const [vehicle, setVehicle] = useState(vehicles[0]);
  const [cargo, setCargo] = useState('');
  const [message, setMessage] = useState('');

  const km = Math.max(1, Number(distance) || 1);
  const fare = vehicle.base + vehicle.rate * km;
  const isTruck = vehicle.rate >= 30;

  function bookRide() {
    if (!from.trim() || !to.trim()) {
      setMessage('পিকআপ ও গন্তব্য লিখুন।');
      return;
    }
    if (!/ঢাকা|Dhaka/i.test(from) ||
        !/ঢাকা|Dhaka/i.test(to)) {
      setMessage('শুধু ঢাকার মধ্যে বুকিং করা যাবে।');
      return;
    }
    if (isTruck && !cargo.trim()) {
      setMessage('কী মাল বহন করবেন লিখুন।');
      return;
    }
    setMessage(
      'ডেমো বুকিং সফল! আনুমানিক ভাড়া ৳' + fare
    );
  }

  return (
    <ScrollView style={s.page}>
      <Text style={s.logo}>MLTX RIDE</Text>
      <Text style={s.subtitle}>YOUR RIDE, YOUR CITY</Text>

      <View style={s.map}>
        <Text style={{fontSize:40}}>📍</Text>
        <Text style={s.white}>DHAKA, BANGLADESH</Text>
        <Text style={s.gray}>ঢাকার মধ্যে রাইড বুক করুন</Text>
      </View>

      <Text style={s.heading}>আপনার যাত্রা</Text>
      <View style={s.card}>
        <Text style={s.label}>কোথা থেকে উঠবেন?</Text>
        <TextInput
          style={s.input}
          value={from}
          onChangeText={setFrom}
          placeholder="পিকআপ লোকেশন"
          placeholderTextColor="#888"
        />
        <Text style={s.label}>কোথায় যাবেন?</Text>
        <TextInput
          style={s.input}
          value={to}
          onChangeText={setTo}
          placeholder="গন্তব্য লিখুন"
          placeholderTextColor="#888"
        />
      </View>

      <Text style={s.heading}>গাড়ি নির্বাচন করুন</Text>
      {vehicles.map((v) => (
        <TouchableOpacity
          key={v.name}
          onPress={() => {
            setVehicle(v);
            setMessage('');
          }}
          style={[
            s.vehicle,
            vehicle.name === v.name && s.active
          ]}
        >
          <Text style={s.icon}>{v.icon}</Text>
          <Text style={s.white}>{v.name}</Text>
          <Text style={s.price}>
            ৳{v.base + v.rate * km}
          </Text>
        </TouchableOpacity>
      ))}

      {isTruck && (
        <View style={s.card}>
          <Text style={s.label}>কী ধরনের মাল বহন করবেন?</Text>
          <TextInput
            style={s.input}
            value={cargo}
            onChangeText={setCargo}
            placeholder="আসবাবপত্র, কার্টন ইত্যাদি"
            placeholderTextColor="#888"
          />
        </View>
      )}

      <Text style={s.heading}>দূরত্ব (কিলোমিটার)</Text>
      <TextInput
        style={s.input}
        keyboardType="numeric"
        value={distance}
        onChangeText={setDistance}
      />

      <View style={s.fareBox}>
        <Text style={s.white}>আনুমানিক ভাড়া</Text>
        <Text style={s.fare}>৳{fare}</Text>
      </View>

      <TouchableOpacity
        style={s.button}
        onPress={bookRide}
      >
        <Text style={s.buttonText}>বুকিং করুন</Text>
      </TouchableOpacity>

      {message !== '' && (
        <Text style={s.message}>{message}</Text>
      )}

      <Text style={s.footer}>MLTX RIDE • DHAKA</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#080808', padding: 18 },
  logo: { color: '#b8ff38', fontSize: 30, fontWeight: '900', marginTop: 25 },
  subtitle: { color: '#888', marginBottom: 25 },
  map: { backgroundColor: '#202820', padding: 30, borderRadius: 18, alignItems: 'center', marginBottom: 25 },
  white: { color: 'white', fontWeight: 'bold' },
  gray: { color: '#aaa', marginTop: 8 },
  heading: { color: 'white', fontSize: 19, fontWeight: 'bold', marginVertical: 12 },
  card: { backgroundColor: '#191919', padding: 15, borderRadius: 14, marginBottom: 15 },
  label: { color: '#aaa', marginTop: 8 },
  input: { backgroundColor: '#222', color: 'white', padding: 13, borderRadius: 9, marginVertical: 8 },
  vehicle: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#191919', padding: 15, borderRadius: 12, marginBottom: 9, borderWidth: 1, borderColor: '#333' },
  active: { borderColor: '#b8ff38', backgroundColor: '#202719' },
  icon: { fontSize: 26, marginRight: 13 },
  price: { color: '#b8ff38', marginLeft: 'auto', fontWeight: 'bold' },
  fareBox: { backgroundColor: '#191919', padding: 18, borderRadius: 12, marginVertical: 15 },
  fare: { color: '#b8ff38', fontSize: 28, fontWeight: 'bold', marginTop: 8 },
  button: { backgroundColor: '#b8ff38', padding: 17, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#000', fontSize: 17, fontWeight: 'bold' },
  message: { color: '#b8ff38', textAlign: 'center', marginTop: 18 },
  footer: { color: '#777', textAlign: 'center', marginVertical: 30 }
});
