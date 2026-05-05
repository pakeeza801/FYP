
/*import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { auth, db } from '../config/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function ProfileScreen({ navigation }) {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [language, setLanguage] = useState('English');
  const [loading, setLoading] = useState(true);

  // 🔥 FETCH USER DATA FROM FIRESTORE
  useEffect(() => {
    if (!auth.currentUser) return;

    const uid = auth.currentUser.uid;

    const fetchUser = async () => {
      try {
        const docRef = doc(db, 'users', uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setName(data.name);
          setEmail(data.email);
          setLanguage(data.preferredLanguage || "English");
        }
      } catch (error) {
        console.log("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // 🔥 CHANGE LANGUAGE FUNCTION
  const changeLanguage = async (lang) => {
    try {
      const uid = auth.currentUser.uid;

      setLanguage(lang); // UI update

      await updateDoc(doc(db, 'users', uid), {
        preferredLanguage: lang
      });

      alert("Language updated to " + lang);

    } catch (error) {
      console.log("Update Error:", error);
    }
  };

  // 🔄 LOADING SCREEN
  if (loading) {
    return (
      <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
        <ActivityIndicator size="large" color="#39A935" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={26} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>

        <View style={{ width: 26 }} />
      </View>

    
      <View style={styles.card}>

        <MaterialCommunityIcons
          name="account-circle"
          size={95}
          color="#39A935"
        />

        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Preferred Language</Text>
          <Text style={styles.value}>{language}</Text>
        </View>

      </View>

      
      <View style={{marginHorizontal:20}}>

        <Text style={{fontWeight:'bold', marginBottom:10}}>
          Change Language
        </Text>

        <View style={styles.langRow}>
          <TouchableOpacity style={styles.langBtn} onPress={() => changeLanguage("English")}>
            <Text>English</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.langBtn} onPress={() => changeLanguage("Urdu")}>
            <Text>Urdu</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.langBtn} onPress={() => changeLanguage("Arabic")}>
            <Text>Arabic</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.langBtn} onPress={() => changeLanguage("French")}>
            <Text>French</Text>
          </TouchableOpacity>
        </View>

      </View>

  
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F6F8'
  },

  header: {
    height: 70,
    backgroundColor: '#39A935',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16
  },

  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  card: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    elevation: 4
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10
  },

  email: {
    color: '#666',
    marginBottom: 20
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10
  },

  label: {
    fontWeight: '600'
  },

  value: {
    color: '#39A935',
    fontWeight: '600'
  },

  langRow:{
    flexDirection:'row',
    flexWrap:'wrap'
  },

  langBtn:{
    padding:10,
    backgroundColor:'#E8F7E6',
    borderRadius:10,
    margin:5
  },

  logoutBtn: {
    backgroundColor: '#39A935',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30
  },

  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }

});*/


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  Modal
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { auth, db } from '../config/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function ProfileScreen({ navigation }) {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [language, setLanguage] = useState('English');
  const [loading, setLoading] = useState(true);

  const [modalVisible, setModalVisible] = useState(false);

  const languages = [
    "English",
    "Urdu",
    "Arabic",
    "French",
    "Spanish",
    "German",
    "Chinese"
  ];

  // 🔥 FETCH USER DATA
  useEffect(() => {
    if (!auth.currentUser) return;

    const uid = auth.currentUser.uid;

    const fetchUser = async () => {
      try {
        const docRef = doc(db, 'users', uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setName(data.name);
          setEmail(data.email);
          setLanguage(data.preferredLanguage || "English");
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // 🔥 CHANGE LANGUAGE
  const changeLanguage = async (lang) => {
    try {
      const uid = auth.currentUser.uid;

      setLanguage(lang);
      setModalVisible(false);

      await updateDoc(doc(db, 'users', uid), {
        preferredLanguage: lang
      });

      alert("Language updated to " + lang);

    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
        <ActivityIndicator size="large" color="#39A935" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={26} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* PROFILE CARD */}
      <View style={styles.card}>
        <MaterialCommunityIcons
          name="account-circle"
          size={95}
          color="#39A935"
        />

        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Preferred Language</Text>
          <Text style={styles.value}>{language}</Text>
        </View>
      </View>

      {/* CHANGE LANGUAGE BUTTON */}
      <TouchableOpacity
        style={styles.changeBtn}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.changeText}>Change Language</Text>
      </TouchableOpacity>

      {/* MODAL LANGUAGE LIST */}
      <Modal visible={modalVisible} animationType="slide" transparent>

        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>

            <Text style={styles.modalTitle}>Select Language</Text>

            {languages.map((lang, index) => (
              <TouchableOpacity
                key={index}
                style={styles.langItem}
                onPress={() => changeLanguage(lang)}
              >
                <Text style={{fontSize:16}}>{lang}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={{color:'red'}}>Cancel</Text>
            </TouchableOpacity>

          </View>
        </View>

      </Modal>

      {/* LOGOUT */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container:{ flex:1, backgroundColor:'#F4F6F8' },

  header:{
    height:70,
    backgroundColor:'#39A935',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingHorizontal:16
  },

  headerTitle:{ color:'#fff', fontSize:20, fontWeight:'bold' },

  card:{
    backgroundColor:'#fff',
    margin:20,
    borderRadius:20,
    padding:25,
    alignItems:'center',
    elevation:4
  },

  name:{ fontSize:20, fontWeight:'bold', marginTop:10 },

  email:{ color:'#666', marginBottom:20 },

  infoRow:{
    flexDirection:'row',
    justifyContent:'space-between',
    width:'100%'
  },

  label:{ fontWeight:'600' },

  value:{ color:'#39A935', fontWeight:'600' },

  changeBtn:{
    backgroundColor:'#E8F7E6',
    marginHorizontal:20,
    padding:16,
    borderRadius:12,
    alignItems:'center'
  },

  changeText:{
    color:'#39A935',
    fontWeight:'bold',
    fontSize:16
  },

  logoutBtn:{
    backgroundColor:'#39A935',
    marginHorizontal:20,
    padding:16,
    borderRadius:12,
    alignItems:'center',
    marginTop:20
  },

  logoutText:{ color:'#fff', fontWeight:'bold', fontSize:16 },

  modalContainer:{
    flex:1,
    backgroundColor:'rgba(0,0,0,0.5)',
    justifyContent:'center',
    alignItems:'center'
  },

  modalBox:{
    width:'80%',
    backgroundColor:'#fff',
    borderRadius:15,
    padding:20
  },

  modalTitle:{
    fontSize:18,
    fontWeight:'bold',
    marginBottom:15,
    textAlign:'center'
  },

  langItem:{
    padding:12,
    borderBottomWidth:1,
    borderBottomColor:'#eee'
  },

  cancelBtn:{
    marginTop:10,
    alignItems:'center'
  }

});