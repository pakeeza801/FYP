
/*import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  StatusBar
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function CreateJoinMeeting({navigation}) {

  const [meetingId, setMeetingId] = useState('');

  // ✅ Auto generate meeting id
  const generateMeetingId = () => {
    return Math.floor(100 + Math.random() * 900) + "-" +
           Math.floor(100 + Math.random() * 900) + "-" +
           Math.floor(100 + Math.random() * 900);
  };

  // ✅ Start Meeting
  const startMeeting = () => {
    const id = generateMeetingId();

    navigation.navigate('MeetingScreen', {
      meetingId: id
    });
  };

  // ✅ Join Meeting
  const joinMeeting = () => {
    if(!meetingId) return;

    navigation.navigate('MeetingScreen', {
      meetingId: meetingId
    });
  };

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>

      

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={()=>navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#111"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Meetings
        </Text>

        <View style={{width:40}}/>
      </View>



      

      <LinearGradient
        colors={['#39A935','#2E8B2B']}
        style={styles.hero}
      >

        <View style={styles.heroIcon}>
          <MaterialCommunityIcons
            name="video-plus"
            size={36}
            color="#39A935"
          />
        </View>

        <Text style={styles.heroTitle}>
          Start a New Meeting
        </Text>

        <Text style={styles.heroSub}>
          Host meetings with AI summaries,
          live captions & real-time translation.
        </Text>


      

        <TouchableOpacity 
          style={styles.startBtn}
          onPress={startMeeting}
        >
          <Text style={styles.startText}>
            Start Meeting
          </Text>
        </TouchableOpacity>

      </LinearGradient>



      

      <View style={styles.dividerRow}>
        <View style={styles.line}/>
        <Text style={styles.or}>OR JOIN A MEETING</Text>
        <View style={styles.line}/>
      </View>



      

      <View style={styles.joinCard}>

        <Text style={styles.label}>
          Meeting ID
        </Text>

        <View style={styles.inputBox}>
          <MaterialCommunityIcons
            name="keyboard-outline"
            size={22}
            color="#39A935"
          />

          <TextInput
            placeholder="Enter Meeting ID"
            placeholderTextColor="#999"
            style={styles.input}
            value={meetingId}
            onChangeText={setMeetingId}
          />
        </View>


        <TouchableOpacity
          style={[
            styles.joinBtn,
            {opacity: meetingId ? 1 : 0.5}
          ]}
          disabled={!meetingId}
          onPress={joinMeeting}
        >
          <Text style={styles.joinText}>
            Join Meeting
          </Text>
        </TouchableOpacity>

      </View>



    

      <View style={styles.infoCard}>

        <MaterialCommunityIcons
          name="shield-check-outline"
          size={26}
          color="#39A935"
        />

        <Text style={styles.infoText}>
          Your meetings are fully encrypted and protected.
        </Text>

      </View>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#FFFFFF',
  padding:20
},

header:{
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'space-between',
  marginBottom:20
},

backBtn:{
  height:40,
  width:40,
  borderRadius:12,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center'
},

headerTitle:{
  fontSize:24,
  fontWeight:'bold',
  color:'#111'
},

hero:{
  borderRadius:40,
  padding:30,
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.45,
  shadowRadius:18,
  elevation:12
},

heroIcon:{
  height:70,
  width:70,
  borderRadius:20,
  backgroundColor:'#fff',
  justifyContent:'center',
  alignItems:'center',
  marginBottom:12
},

heroTitle:{
  color:'#fff',
  fontSize:24,
  fontWeight:'bold'
},

heroSub:{
  color:'#E8FFE6',
  textAlign:'center',
  marginTop:8,
  marginBottom:22,
  lineHeight:20
},

startBtn:{
  backgroundColor:'#fff',
  paddingVertical:16,
  paddingHorizontal:50,
  borderRadius:18
},

startText:{
  color:'#39A935',
  fontWeight:'bold',
  fontSize:16
},

dividerRow:{
  flexDirection:'row',
  alignItems:'center',
  marginVertical:35
},

line:{
  flex:1,
  height:1,
  backgroundColor:'#E5E5E5'
},

or:{
  marginHorizontal:12,
  color:'#999',
  fontWeight:'700',
  fontSize:12
},

joinCard:{
  backgroundColor:'#FFFFFF',
  borderRadius:30,
  padding:22,

  shadowColor:'#000',
  shadowOpacity:0.06,
  shadowRadius:12,
  elevation:8
},

label:{
  fontWeight:'bold',
  marginBottom:12,
  fontSize:16
},

inputBox:{
  flexDirection:'row',
  alignItems:'center',
  borderWidth:1,
  borderColor:'#EFEFEF',
  borderRadius:16,
  paddingHorizontal:16,
  height:58,
  marginBottom:18
},

input:{
  flex:1,
  marginLeft:10,
  fontSize:15
},

joinBtn:{
  backgroundColor:'#39A935',
  height:58,
  borderRadius:16,
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.4,
  shadowRadius:10,
  elevation:6
},

joinText:{
  color:'#fff',
  fontWeight:'bold',
  fontSize:16
},

infoCard:{
  flexDirection:'row',
  alignItems:'center',
  marginTop:28,
  backgroundColor:'#F4FFF2',
  padding:18,
  borderRadius:20
},

infoText:{
  marginLeft:10,
  color:'#444',
  flex:1
}

});*/

/*import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';

export default function CreateJoinMeeting({navigation}) {

  const [meetingId, setMeetingId] = useState('');

  // ✅ JOIN MEETING FUNCTION
  const joinMeeting = async () => {

    if(!meetingId){
      Alert.alert("Error", "Please enter Meeting ID");
      return;
    }

    try {
      // 🔥 Firestore me check karo meeting exist karti hai ya nahi
      const meetingRef = doc(db, "meetings", meetingId);
      const meetingSnap = await getDoc(meetingRef);

      if(!meetingSnap.exists()){
        Alert.alert("Invalid ID", "Meeting not found");
        return;
      }

      // ✅ agar meeting exist karti hai to join karo
      navigation.navigate('MeetingScreen', {
        meetingId: meetingId
      });

    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>



      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={()=>navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#111"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Join Meeting
        </Text>

        <View style={{width:40}}/>
      </View>


    

      <View style={styles.joinCard}>

        <Text style={styles.label}>
          Enter Meeting ID
        </Text>

        <View style={styles.inputBox}>
          <MaterialCommunityIcons
            name="keyboard-outline"
            size={22}
            color="#39A935"
          />

          <TextInput
            placeholder="e.g 123-456-789"
            placeholderTextColor="#999"
            style={styles.input}
            value={meetingId}
            onChangeText={setMeetingId}
          />
        </View>


        <TouchableOpacity
          style={[
            styles.joinBtn,
            {opacity: meetingId ? 1 : 0.5}
          ]}
          disabled={!meetingId}
          onPress={joinMeeting}
        >
          <Text style={styles.joinText}>
            Join Meeting
          </Text>
        </TouchableOpacity>

      </View>


    

      <View style={styles.infoCard}>

        <MaterialCommunityIcons
          name="shield-check-outline"
          size={26}
          color="#39A935"
        />

        <Text style={styles.infoText}>
          Join meetings securely with encrypted connection.
        </Text>

      </View>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#FFFFFF',
  padding:20
},

header:{
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'space-between',
  marginBottom:20
},

backBtn:{
  height:40,
  width:40,
  borderRadius:12,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center'
},

headerTitle:{
  fontSize:24,
  fontWeight:'bold',
  color:'#111'
},

hero:{
  borderRadius:40,
  padding:30,
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.45,
  shadowRadius:18,
  elevation:12
},

heroIcon:{
  height:70,
  width:70,
  borderRadius:20,
  backgroundColor:'#fff',
  justifyContent:'center',
  alignItems:'center',
  marginBottom:12
},

heroTitle:{
  color:'#fff',
  fontSize:24,
  fontWeight:'bold'
},

heroSub:{
  color:'#E8FFE6',
  textAlign:'center',
  marginTop:8,
  marginBottom:22,
  lineHeight:20
},

startBtn:{
  backgroundColor:'#fff',
  paddingVertical:16,
  paddingHorizontal:50,
  borderRadius:18
},

startText:{
  color:'#39A935',
  fontWeight:'bold',
  fontSize:16
},

dividerRow:{
  flexDirection:'row',
  alignItems:'center',
  marginVertical:35
},

line:{
  flex:1,
  height:1,
  backgroundColor:'#E5E5E5'
},

or:{
  marginHorizontal:12,
  color:'#999',
  fontWeight:'700',
  fontSize:12
},

joinCard:{
  backgroundColor:'#FFFFFF',
  borderRadius:30,
  padding:22,

  shadowColor:'#000',
  shadowOpacity:0.06,
  shadowRadius:12,
  elevation:8
},

label:{
  fontWeight:'bold',
  marginBottom:12,
  fontSize:16
},

inputBox:{
  flexDirection:'row',
  alignItems:'center',
  borderWidth:1,
  borderColor:'#EFEFEF',
  borderRadius:16,
  paddingHorizontal:16,
  height:58,
  marginBottom:18
},

input:{
  flex:1,
  marginLeft:10,
  fontSize:15
},

joinBtn:{
  backgroundColor:'#39A935',
  height:58,
  borderRadius:16,
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.4,
  shadowRadius:10,
  elevation:6
},

joinText:{
  color:'#fff',
  fontWeight:'bold',
  fontSize:16
},

infoCard:{
  flexDirection:'row',
  alignItems:'center',
  marginTop:28,
  backgroundColor:'#F4FFF2',
  padding:18,
  borderRadius:20
},

infoText:{
  marginLeft:10,
  color:'#444',
  flex:1
}

});*/


/*import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';

export default function CreateJoinMeeting({navigation}) {

  const [meetingId, setMeetingId] = useState('');

  // ✅ JOIN MEETING FUNCTION
  const joinMeeting = async () => {

    if(!meetingId){
      Alert.alert("Error", "Please enter Meeting ID");
      return;
    }

    try {
      // 🔥 Firestore me check karo meeting exist karti hai ya nahi
      const meetingRef = doc(db, "meetings", meetingId);
      const meetingSnap = await getDoc(meetingRef);

      if(!meetingSnap.exists()){
        Alert.alert("Invalid ID", "Meeting not found");
        return;
      }

      // ✅ agar meeting exist karti hai to join karo
      navigation.navigate('MeetingScreen', {
        meetingId: meetingId
      });

    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>

      

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={()=>navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#111"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Join Meeting
        </Text>

        <View style={{width:40}}/>
      </View>


  

      <View style={styles.joinCard}>

        <Text style={styles.label}>
          Enter Meeting ID
        </Text>

        <View style={styles.inputBox}>
          <MaterialCommunityIcons
            name="keyboard-outline"
            size={22}
            color="#39A935"
          />

          <TextInput
            placeholder="e.g 123-456-789"
            placeholderTextColor="#999"
            style={styles.input}
            value={meetingId}
            onChangeText={setMeetingId}
          />
        </View>


        <TouchableOpacity
          style={[
            styles.joinBtn,
            {opacity: meetingId ? 1 : 0.5}
          ]}
          disabled={!meetingId}
          onPress={joinMeeting}
        >
          <Text style={styles.joinText}>
            Join Meeting
          </Text>
        </TouchableOpacity>

      </View>




      <View style={styles.infoCard}>

        <MaterialCommunityIcons
          name="shield-check-outline"
          size={26}
          color="#39A935"
        />

        <Text style={styles.infoText}>
          Join meetings securely with encrypted connection.
        </Text>

      </View>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#39A935',
  padding:20
},

header:{
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'space-between',
  marginBottom:20,
  backgroundColor:'#39A935'
},

backBtn:{
  height:40,
  width:40,
  borderRadius:12,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center'
},

headerTitle:{
  fontSize:24,
  fontWeight:'bold',
  color:'#111'
},

hero:{
  borderRadius:40,
  padding:30,
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.45,
  shadowRadius:18,
  elevation:12
},

heroIcon:{
  height:70,
  width:70,
  borderRadius:20,
  backgroundColor:'#fff',
  justifyContent:'center',
  alignItems:'center',
  marginBottom:12
},

heroTitle:{
  color:'#fff',
  fontSize:24,
  fontWeight:'bold'
},

heroSub:{
  color:'#E8FFE6',
  textAlign:'center',
  marginTop:8,
  marginBottom:22,
  lineHeight:20
},

startBtn:{
  backgroundColor:'#fff',
  paddingVertical:16,
  paddingHorizontal:50,
  borderRadius:18
},

startText:{
  color:'#39A935',
  fontWeight:'bold',
  fontSize:16
},

dividerRow:{
  flexDirection:'row',
  alignItems:'center',
  marginVertical:35
},

line:{
  flex:1,
  height:1,
  backgroundColor:'#E5E5E5'
},

or:{
  marginHorizontal:12,
  color:'#999',
  fontWeight:'700',
  fontSize:12
},

joinCard:{
  backgroundColor:'#FFFFFF',
  borderRadius:30,
  padding:22,

  shadowColor:'#000',
  shadowOpacity:0.06,
  shadowRadius:12,
  elevation:8
},

label:{
  fontWeight:'bold',
  marginBottom:12,
  fontSize:16
},

inputBox:{
  flexDirection:'row',
  alignItems:'center',
  borderWidth:1,
  borderColor:'#EFEFEF',
  borderRadius:16,
  paddingHorizontal:16,
  height:58,
  marginBottom:18
},

input:{
  flex:1,
  marginLeft:10,
  fontSize:15
},

joinBtn:{
  backgroundColor:'#39A935',
  height:58,
  borderRadius:16,
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.4,
  shadowRadius:10,
  elevation:6
},

joinText:{
  color:'#fff',
  fontWeight:'bold',
  fontSize:16
},

infoCard:{
  flexDirection:'row',
  alignItems:'center',
  marginTop:28,
  backgroundColor:'#F4FFF2',
  padding:18,
  borderRadius:20
},

infoText:{
  marginLeft:10,
  color:'#444',
  flex:1
}

});*/


/*import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert,
  Modal,
  FlatList
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { auth } from '../../config/firebase';
import { setDoc, serverTimestamp } from 'firebase/firestore';

export default function CreateJoinMeeting({navigation}) {

  const [meetingId, setMeetingId] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [languageModalVisible, setLanguageModalVisible] = useState(false);

  const languages = [
    "English",
    "Urdu",
    "Arabic",
    "French",
    "Spanish",
    "German",
    "Chinese"
  ];

  // ✅ JOIN MEETING FUNCTION
  const joinMeeting = async () => {

  if(!meetingId){
    Alert.alert("Error", "Please enter Meeting ID");
    return;
  }

  try {

    const meetingRef = doc(db, "meetings", meetingId);
    const meetingSnap = await getDoc(meetingRef);

    if(!meetingSnap.exists()){
      Alert.alert("Invalid ID", "Meeting not found");
      return;
    }

    const uid = auth.currentUser.uid;

    // 🔥 SAVE PARTICIPANT IN FIRESTORE
    await setDoc(
      doc(db, "meetings", meetingId, "participants", uid),
      {
        uid: uid,
        name: auth.currentUser.email,
        language: selectedLanguage,   // ⭐ selected language save ho rahi
        role: "participant",
        isMuted: false,
        joinedAt: serverTimestamp()
      }
    );

    // ✅ navigate to meeting screen
    navigation.navigate('MeetingScreen', {
      meetingId: meetingId,
      language: selectedLanguage
    });

  } catch (error) {
    console.log(error);
    Alert.alert("Error", "Something went wrong");
  }
};
  return (
    <SafeAreaView style={styles.container}>

      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>

    

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={()=>navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#111"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Join Meeting
        </Text>

        <View style={{width:40}}/>
      </View>

  

      <View style={styles.joinCard}>

        <Text style={styles.label}>Enter Meeting ID</Text>

        <View style={styles.inputBox}>
          <MaterialCommunityIcons
            name="keyboard-outline"
            size={22}
            color="#39A935"
          />

          <TextInput
            placeholder="e.g 123-456-789"
            placeholderTextColor="#999"
            style={styles.input}
            value={meetingId}
            onChangeText={setMeetingId}
          />
        </View>

    

        <TouchableOpacity
          style={styles.languageBox}
          onPress={()=>setLanguageModalVisible(true)}
        >
          <MaterialCommunityIcons name="translate" size={22} color="#39A935"/>
          <Text style={styles.languageText}>
            {selectedLanguage}
          </Text>
        </TouchableOpacity>

        

        <TouchableOpacity
          style={[
            styles.joinBtn,
            {opacity: meetingId ? 1 : 0.5}
          ]}
          disabled={!meetingId}
          onPress={joinMeeting}
        >
          <Text style={styles.joinText}>
            Join Meeting
          </Text>
        </TouchableOpacity>

      </View>

  

      <Modal
        visible={languageModalVisible}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>

          <View style={styles.modalBox}>

            <Text style={styles.modalTitle}>
              Select Language
            </Text>

            <FlatList
              data={languages}
              keyExtractor={(item)=>item}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.langItem}
                  onPress={()=>{
                    setSelectedLanguage(item);
                    setLanguageModalVisible(false);
                  }}
                >
                  <Text style={styles.langText}>{item}</Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              onPress={()=>setLanguageModalVisible(false)}
            >
              <Text style={styles.cancelBtn}>Cancel</Text>
            </TouchableOpacity>

          </View>

        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#FFFFFF',
  padding:20
},

header:{
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'space-between',
  marginBottom:20,
   backgroundColor:'#39A935',
},

backBtn:{
  height:40,
  width:40,
  borderRadius:12,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center'
},

headerTitle:{
  fontSize:24,
  fontWeight:'bold',
  color:'#111',
    backgroundColor:'#39A935',
},

joinCard:{
  backgroundColor:'#FFFFFF',
  borderRadius:30,
  padding:22,
  elevation:8
},

label:{
  fontWeight:'bold',
  marginBottom:12,
  fontSize:16
},

inputBox:{
  flexDirection:'row',
  alignItems:'center',
  borderWidth:1,
  borderColor:'#EFEFEF',
  borderRadius:16,
  paddingHorizontal:16,
  height:58,
  marginBottom:15
},

input:{
  flex:1,
  marginLeft:10,
  fontSize:15
},

languageBox:{
  flexDirection:'row',
  alignItems:'center',
  borderWidth:1,
  borderColor:'#EFEFEF',
  borderRadius:16,
  paddingHorizontal:16,
  height:58,
  marginBottom:18
},

languageText:{
  marginLeft:10,
  fontSize:15
},

joinBtn:{
  backgroundColor:'#39A935',
  height:58,
  borderRadius:16,
  justifyContent:'center',
  alignItems:'center',
},

joinText:{
  color:'#fff',
  fontWeight:'bold',
  fontSize:16
},


modalOverlay:{
  flex:1,
  backgroundColor:'rgba(0,0,0,0.3)',
  justifyContent:'center',
  padding:20
},

modalBox:{
  backgroundColor:'#fff',
  borderRadius:20,
  padding:20,
  maxHeight:'70%'
},

modalTitle:{
  fontSize:18,
  fontWeight:'bold',
  marginBottom:15,
  textAlign:'center'
},

langItem:{
  paddingVertical:14,
  borderBottomWidth:1,
  borderBottomColor:'#eee'
},

langText:{
  fontSize:16
},

cancelBtn:{
  textAlign:'center',
  marginTop:15,
  color:'red',
  fontWeight:'bold'
}

});*/


import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert,
  Modal,
  FlatList
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../config/firebase';

export default function CreateJoinMeeting({navigation}) {

  const [meetingId, setMeetingId] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [languageModalVisible, setLanguageModalVisible] = useState(false);

  const languages = [
    "English",
    "Urdu",
    "Arabic",
    "French",
    "Spanish",
    "German",
    "Chinese"
  ];

  // ✅ JOIN MEETING FUNCTION
  const joinMeeting = async () => {

    if(!meetingId){
      Alert.alert("Error", "Please enter Meeting ID");
      return;
    }

    try {

      const meetingRef = doc(db, "meetings", meetingId);
      const meetingSnap = await getDoc(meetingRef);

      if(!meetingSnap.exists()){
        Alert.alert("Invalid ID", "Meeting not found");
        return;
      }

      const uid = auth.currentUser.uid;

      console.log("Selected Language:", selectedLanguage); // ⭐ Debug

      // 🔥 SAVE PARTICIPANT
      await setDoc(
        doc(db, "meetings", meetingId, "participants", uid),
        {
          uid: uid,
          name: auth.currentUser.email,
          language: selectedLanguage,   // ⭐ user selected language
          role: "participant",
          isMuted: false,
          joinedAt: serverTimestamp()
        }
      );

      navigation.navigate('MeetingScreen', {
        meetingId: meetingId,
        language: selectedLanguage
      });

    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong");
    }
  };


  // ✅ LANGUAGE SELECT FUNCTION
  const selectLanguage = (lang) => {
    setSelectedLanguage(lang);
    setLanguageModalVisible(false);
  };


  return (
    <SafeAreaView style={styles.container}>

      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={()=>navigation.goBack()}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff"/>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Join Meeting</Text>

        <View style={{width:40}}/>
      </View>


      <View style={styles.joinCard}>

        <Text style={styles.label}>Enter Meeting ID</Text>

        <View style={styles.inputBox}>
          <MaterialCommunityIcons name="keyboard-outline" size={22} color="#39A935"/>

          <TextInput
            placeholder="e.g 123-456-789"
            placeholderTextColor="#999"
            style={styles.input}
            value={meetingId}
            onChangeText={setMeetingId}
          />
        </View>


        <TouchableOpacity
          style={styles.languageBox}
          onPress={()=>setLanguageModalVisible(true)}
        >
          <MaterialCommunityIcons name="translate" size={22} color="#39A935"/>
          <Text style={styles.languageText}>{selectedLanguage}</Text>
        </TouchableOpacity>


        <TouchableOpacity
          style={[
            styles.joinBtn,
            {opacity: meetingId ? 1 : 0.5}
          ]}
          disabled={!meetingId}
          onPress={joinMeeting}
        >
          <Text style={styles.joinText}>Join Meeting</Text>
        </TouchableOpacity>

      </View>


      {/* LANGUAGE MODAL */}
      <Modal
        visible={languageModalVisible}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>

          <View style={styles.modalBox}>

            <Text style={styles.modalTitle}>
              Select Language
            </Text>

            <FlatList
              data={languages}
              keyExtractor={(item)=>item}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.langItem}
                  onPress={()=> selectLanguage(item)}   // ⭐ FIXED
                >
                  <Text style={styles.langText}>{item}</Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              onPress={()=>setLanguageModalVisible(false)}
            >
              <Text style={styles.cancelBtn}>Cancel</Text>
            </TouchableOpacity>

          </View>

        </View>
      </Modal>

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#FFFFFF',
  padding:20
},

header:{
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'space-between',
  marginBottom:20,
  backgroundColor:'#39A935',
},

backBtn:{
  height:40,
  width:40,
  borderRadius:12,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center'
},

headerTitle:{
  fontSize:24,
  fontWeight:'bold',
  color:'#FFF',
},

joinCard:{
  backgroundColor:'#FFFFFF',
  borderRadius:30,
  padding:22,
  elevation:8
},

label:{
  fontWeight:'bold',
  marginBottom:12,
  fontSize:16
},

inputBox:{
  flexDirection:'row',
  alignItems:'center',
  borderWidth:1,
  borderColor:'#EFEFEF',
  borderRadius:16,
  paddingHorizontal:16,
  height:58,
  marginBottom:15
},

input:{
  flex:1,
  marginLeft:10,
  fontSize:15
},

languageBox:{
  flexDirection:'row',
  alignItems:'center',
  borderWidth:1,
  borderColor:'#EFEFEF',
  borderRadius:16,
  paddingHorizontal:16,
  height:58,
  marginBottom:18
},

languageText:{
  marginLeft:10,
  fontSize:15
},

joinBtn:{
  backgroundColor:'#39A935',
  height:58,
  borderRadius:16,
  justifyContent:'center',
  alignItems:'center',
},

joinText:{
  color:'#fff',
  fontWeight:'bold',
  fontSize:16
},

modalOverlay:{
  flex:1,
  backgroundColor:'rgba(0,0,0,0.3)',
  justifyContent:'center',
  padding:20
},

modalBox:{
  backgroundColor:'#fff',
  borderRadius:20,
  padding:20,
  maxHeight:'70%'
},

modalTitle:{
  fontSize:18,
  fontWeight:'bold',
  marginBottom:15,
  textAlign:'center'
},

langItem:{
  paddingVertical:14,
  borderBottomWidth:1,
  borderBottomColor:'#eee'
},

langText:{
  fontSize:16
},

cancelBtn:{
  textAlign:'center',
  marginTop:15,
  color:'red',
  fontWeight:'bold'
}

});



