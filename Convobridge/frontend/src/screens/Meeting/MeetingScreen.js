
/*import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Modal,
  Animated
} from 'react-native';

import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function MeetingScreen({navigation, route}) {

  const meetingId = route?.params?.meetingId || "458-568-921";

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale,{
          toValue:1.15,
          duration:800,
          useNativeDriver:true
        }),
        Animated.timing(scale,{
          toValue:1,
          duration:800,
          useNativeDriver:true
        })
      ])
    ).start();
  },[]);


  useEffect(() => {
    const timer = setInterval(()=>setSeconds(p=>p+1),1000);
    return ()=>clearInterval(timer);
  },[]);

  const formatTime = () =>{
    const m = Math.floor(seconds/60);
    const s = seconds%60;
    return `${m}:${s<10?'0'+s:s}`;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#000" barStyle="light-content"/>

      
      <View style={styles.header}>

        <View>
          <Text style={styles.title}>ConvoBridge</Text>
          <Text style={styles.info}>
            {formatTime()} • ID: {meetingId}
          </Text>
        </View>

        <View style={styles.rec}>
          <View style={styles.dot}/>
          <Text style={styles.recText}>REC</Text>
        </View>

      </View>


      
      <View style={styles.voiceArea}>

        <Animated.View
          style={[styles.voiceRing,{transform:[{scale}]}]}
        />

        <View style={styles.voiceCircle}>
          <MaterialCommunityIcons
            name="account"
            size={90}
            color="#39A935"
          />
        </View>

        <Text style={styles.speaking}>
          AI Listening...
        </Text>

        <View style={styles.participants}>
          <MaterialCommunityIcons
            name="account-multiple"
            size={18}
            color="#fff"
          />
          <Text style={{color:'#fff',marginLeft:5}}>5</Text>
        </View>

      </View>


      
      <View style={styles.controls}>

        <TouchableOpacity
          style={[styles.controlBtn,!micOn && styles.offBtn]}
          onPress={()=>setMicOn(!micOn)}
        >
          <Ionicons
            name={micOn ? "mic" : "mic-off"}
            size={26}
            color="#fff"
          />
        </TouchableOpacity>


        <TouchableOpacity
          style={[styles.controlBtn,!camOn && styles.offBtn]}
          onPress={()=>setCamOn(!camOn)}
        >
          <Ionicons
            name={camOn ? "videocam" : "videocam-off"}
            size={26}
            color="#fff"
          />
        </TouchableOpacity>


        <TouchableOpacity
          style={styles.endCall}
          onPress={()=>navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="phone-hangup"
            size={30}
            color="#fff"
          />
        </TouchableOpacity>


        <TouchableOpacity
          style={styles.controlBtn}
          onPress={()=>setMenuVisible(true)}
        >
          <MaterialCommunityIcons
            name="dots-vertical"
            size={26}
            color="#fff"
          />
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        style={styles.summaryBtn}
        onPress={()=>navigation.navigate('Summary')}
      >
        <MaterialCommunityIcons
          name="file-document-outline"
          size={22}
          color="#fff"
        />
        <Text style={styles.summaryText}>
          View Live Summary
        </Text>
      </TouchableOpacity>




      
      <Modal visible={menuVisible} transparent animationType="slide">

        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={()=>setMenuVisible(false)}
        >

          <View style={styles.menu}>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="monitor-share"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Share Screen</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons
                name="chatbubble-ellipses"
                size={24}
                color="#39A935"
              />
              <Text style={styles.menuText}>Chat</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="account-multiple"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Participants</Text>
            </TouchableOpacity>

          </View>

        </TouchableOpacity>

      </Modal>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#000'
},

header:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center',
  paddingHorizontal:20,
  marginTop:5
},

title:{
  color:'#fff',
  fontSize:20,
  fontWeight:'bold'
},

info:{
  color:'#aaa',
  marginTop:3
},

rec:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'#1C1C1E',
  paddingHorizontal:10,
  paddingVertical:5,
  borderRadius:10
},

dot:{
  height:8,
  width:8,
  borderRadius:4,
  backgroundColor:'red',
  marginRight:6
},

recText:{
  color:'#fff',
  fontSize:12
},


voiceArea:{
  flex:1,
  justifyContent:'center',
  alignItems:'center'
},

voiceRing:{
  position:'absolute',
  height:230,
  width:230,
  borderRadius:120,
  borderWidth:2,
  borderColor:'#39A935'
},

voiceCircle:{
  height:180,
  width:180,
  borderRadius:100,
  backgroundColor:'#111',
  justifyContent:'center',
  alignItems:'center'
},

speaking:{
  color:'#fff',
  marginTop:20,
  fontSize:16
},

participants:{
  position:'absolute',
  top:70,
  right:60,
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'#2C2C2E',
  paddingHorizontal:10,
  paddingVertical:4,
  borderRadius:12
},


controls:{
  flexDirection:'row',
  justifyContent:'space-evenly',
  alignItems:'center',
  paddingVertical:22,
  backgroundColor:'#111',
  borderTopLeftRadius:30,
  borderTopRightRadius:30
},

controlBtn:{
  height:65,
  width:65,
  borderRadius:35,
  backgroundColor:'#2C2C2E',
  justifyContent:'center',
  alignItems:'center'
},

offBtn:{
  backgroundColor:'#FF453A'
},

endCall:{
  height:80,
  width:80,
  borderRadius:40,
  backgroundColor:'#FF3B30',
  justifyContent:'center',
  alignItems:'center',
  elevation:10
},




summaryBtn:{
  flexDirection:'row',
  justifyContent:'center',
  alignItems:'center',
  backgroundColor:'#39A935',
  margin:20,
  paddingVertical:14,
  borderRadius:18,
  elevation:6
},

summaryText:{
  color:'#fff',
  fontWeight:'bold',
  marginLeft:8,
  fontSize:15
},


modalOverlay:{
  flex:1,
  justifyContent:'flex-end',
  backgroundColor:'rgba(0,0,0,0.7)'
},

menu:{
  backgroundColor:'#fff',
  padding:25,
  borderTopLeftRadius:30,
  borderTopRightRadius:30
},

menuItem:{
  flexDirection:'row',
  alignItems:'center',
  paddingVertical:18
},

menuText:{
  fontSize:16,
  marginLeft:15,
  fontWeight:'600'
}

});*/


/*import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Modal,
  Animated
} from 'react-native';

import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function MeetingScreen({ navigation, route }) {

  const meetingId = route?.params?.meetingId || "458-568-921";

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const scale = useRef(new Animated.Value(1)).current;

  // Voice animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.15,
          duration: 800,
          useNativeDriver: true
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true
        })
      ])
    ).start();
  }, []);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => setSeconds(p => p + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' + s : s}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />

      
      <View style={styles.header}>

        <View>
          <Text style={styles.title}>ConvoBridge</Text>
          <Text style={styles.info}>
            {formatTime()} • ID: {meetingId}
          </Text>
        </View>

        <View style={styles.rec}>
          <View style={styles.dot} />
          <Text style={styles.recText}>REC</Text>
        </View>

      </View>


    
      <View style={styles.voiceArea}>

        <Animated.View
          style={[styles.voiceRing, { transform: [{ scale }] }]}
        />

        <View style={styles.voiceCircle}>
          <MaterialCommunityIcons
            name="account"
            size={90}
            color="#39A935"
          />
        </View>

        <Text style={styles.speaking}>
          AI Listening...
        </Text>

        <View style={styles.participants}>
          <MaterialCommunityIcons
            name="account-multiple"
            size={18}
            color="#fff"
          />
          <Text style={{ color: '#fff', marginLeft: 5 }}>5</Text>
        </View>

      </View>


    
      <View style={styles.controls}>

        <TouchableOpacity
          style={[styles.controlBtn, !micOn && styles.offBtn]}
          onPress={() => setMicOn(!micOn)}
        >
          <Ionicons
            name={micOn ? "mic" : "mic-off"}
            size={26}
            color="#fff"
          />
        </TouchableOpacity>


        <TouchableOpacity
          style={[styles.controlBtn, !camOn && styles.offBtn]}
          onPress={() => setCamOn(!camOn)}
        >
          <Ionicons
            name={camOn ? "videocam" : "videocam-off"}
            size={26}
            color="#fff"
          />
        </TouchableOpacity>


        <TouchableOpacity
          style={styles.endCall}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="phone-hangup"
            size={30}
            color="#fff"
          />
        </TouchableOpacity>


        <TouchableOpacity
          style={styles.controlBtn}
          onPress={() => setMenuVisible(true)}
        >
          <MaterialCommunityIcons
            name="dots-vertical"
            size={26}
            color="#fff"
          />
        </TouchableOpacity>

      </View>


    
      <TouchableOpacity
        style={styles.summaryBtn}
        onPress={() =>
          navigation.navigate('Summary', { meetingId })
        }
      >
        <MaterialCommunityIcons
          name="file-document-outline"
          size={22}
          color="#fff"
        />
        <Text style={styles.summaryText}>
          View Live Summary
        </Text>
      </TouchableOpacity>




      <Modal visible={menuVisible} transparent animationType="slide">

        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setMenuVisible(false)}
        >

          <View style={styles.menu}>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="monitor-share"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Share Screen</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons
                name="chatbubble-ellipses"
                size={24}
                color="#39A935"
              />
              <Text style={styles.menuText}>Chat</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="account-multiple"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Participants</Text>
            </TouchableOpacity>

          </View>

        </TouchableOpacity>

      </Modal>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#000'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 5
  },

  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  info: {
    color: '#aaa',
    marginTop: 3
  },

  rec: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10
  },

  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: 'red',
    marginRight: 6
  },

  recText: {
    color: '#fff',
    fontSize: 12
  },


  voiceArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  voiceRing: {
    position: 'absolute',
    height: 230,
    width: 230,
    borderRadius: 120,
    borderWidth: 2,
    borderColor: '#39A935'
  },

  voiceCircle: {
    height: 180,
    width: 180,
    borderRadius: 100,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center'
  },

  speaking: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16
  },

  participants: {
    position: 'absolute',
    top: 70,
    right: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },


  controls: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: 22,
    backgroundColor: '#111',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  controlBtn: {
    height: 65,
    width: 65,
    borderRadius: 35,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center'
  },

  offBtn: {
    backgroundColor: '#FF453A'
  },

  endCall: {
    height: 80,
    width: 80,
    borderRadius: 40,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10
  },


  summaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#39A935',
    margin: 20,
    paddingVertical: 14,
    borderRadius: 18,
    elevation: 6
  },

  summaryText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 15
  },


  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.7)'
  },

  menu: {
    backgroundColor: '#fff',
    padding: 25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18
  },

  menuText: {
    fontSize: 16,
    marginLeft: 15,
    fontWeight: '600'
  }

});*/


/*import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Modal,
  Animated
} from 'react-native';

import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function MeetingScreen({ navigation, route }) {

  const meetingId = route?.params?.meetingId || "458-568-921";

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [seconds, setSeconds] = useState(0);

  // ⭐ Example Transcript (Later replace with AI speech-to-text)
  const [transcript] = useState(
    "Today we discussed the mobile app development progress. "
    + "The UI design is completed successfully. "
    + "Backend integration will start next week. "
    + "Ali will handle API integration and Sara will perform testing."
  );

  const scale = useRef(new Animated.Value(1)).current;

  // Voice animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.15,
          duration: 800,
          useNativeDriver: true
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true
        })
      ])
    ).start();
  }, []);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => setSeconds(p => p + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' + s : s}`;
  };

  // ⭐ Meeting Data for Summary Screen
  const meetingData = {
    meetingId,
    title: "Project Discussion",
    duration: formatTime(),
    participants: ["Ali", "Sara", "Ahmed"],
    transcript: transcript
  };


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />

      
      <View style={styles.header}>

        <View>
          <Text style={styles.title}>ConvoBridge</Text>
          <Text style={styles.info}>
            {formatTime()} • ID: {meetingId}
          </Text>
        </View>

        <View style={styles.rec}>
          <View style={styles.dot} />
          <Text style={styles.recText}>REC</Text>
        </View>

      </View>


      
      <View style={styles.voiceArea}>

        <Animated.View
          style={[styles.voiceRing, { transform: [{ scale }] }]}
        />

        <View style={styles.voiceCircle}>
          <MaterialCommunityIcons
            name="account"
            size={90}
            color="#39A935"
          />
        </View>

        <Text style={styles.speaking}>
          AI Listening...
        </Text>

        <View style={styles.participants}>
          <MaterialCommunityIcons
            name="account-multiple"
            size={18}
            color="#fff"
          />
          <Text style={{ color: '#fff', marginLeft: 5 }}>5</Text>
        </View>

      </View>


      
      <View style={styles.controls}>

        <TouchableOpacity
          style={[styles.controlBtn, !micOn && styles.offBtn]}
          onPress={() => setMicOn(!micOn)}
        >
          <Ionicons
            name={micOn ? "mic" : "mic-off"}
            size={26}
            color="#fff"
          />
        </TouchableOpacity>


        <TouchableOpacity
          style={[styles.controlBtn, !camOn && styles.offBtn]}
          onPress={() => setCamOn(!camOn)}
        >
          <Ionicons
            name={camOn ? "videocam" : "videocam-off"}
            size={26}
            color="#fff"
          />
        </TouchableOpacity>


        <TouchableOpacity
          style={styles.endCall}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="phone-hangup"
            size={30}
            color="#fff"
          />
        </TouchableOpacity>


        <TouchableOpacity
          style={styles.controlBtn}
          onPress={() => setMenuVisible(true)}
        >
          <MaterialCommunityIcons
            name="dots-vertical"
            size={26}
            color="#fff"
          />
        </TouchableOpacity>

      </View>


      
      <TouchableOpacity
        style={styles.summaryBtn}
        onPress={() =>
          navigation.navigate('Summary', meetingData)
        }
      >
        <MaterialCommunityIcons
          name="file-document-outline"
          size={22}
          color="#fff"
        />
        <Text style={styles.summaryText}>
          View Live Summary
        </Text>
      </TouchableOpacity>



    
      <Modal visible={menuVisible} transparent animationType="slide">

        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setMenuVisible(false)}
        >

          <View style={styles.menu}>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="monitor-share"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Share Screen</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons
                name="chatbubble-ellipses"
                size={24}
                color="#39A935"
              />
              <Text style={styles.menuText}>Chat</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="account-multiple"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Participants</Text>
            </TouchableOpacity>

          </View>

        </TouchableOpacity>

      </Modal>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#000'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 5
  },

  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  info: {
    color: '#aaa',
    marginTop: 3
  },

  rec: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10
  },

  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: 'red',
    marginRight: 6
  },

  recText: {
    color: '#fff',
    fontSize: 12
  },


  voiceArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  voiceRing: {
    position: 'absolute',
    height: 230,
    width: 230,
    borderRadius: 120,
    borderWidth: 2,
    borderColor: '#39A935'
  },

  voiceCircle: {
    height: 180,
    width: 180,
    borderRadius: 100,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center'
  },

  speaking: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16
  },

  participants: {
    position: 'absolute',
    top: 70,
    right: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },


  controls: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: 22,
    backgroundColor: '#111',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  controlBtn: {
    height: 65,
    width: 65,
    borderRadius: 35,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center'
  },

  offBtn: {
    backgroundColor: '#FF453A'
  },

  endCall: {
    height: 80,
    width: 80,
    borderRadius: 40,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10
  },


  summaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#39A935',
    margin: 20,
    paddingVertical: 14,
    borderRadius: 18,
    elevation: 6
  },

  summaryText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 15
  },


  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.7)'
  },

  menu: {
    backgroundColor: '#fff',
    padding: 25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18
  },

  menuText: {
    fontSize: 16,
    marginLeft: 15,
    fontWeight: '600'
  }

});*/

/*import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Modal,
  Animated
} from 'react-native';

import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function MeetingScreen({ navigation, route }) {

  const meetingId = route?.params?.meetingId || "458-568-921";

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [seconds, setSeconds] = useState(0);

  // Example transcript (later AI se replace hoga)
  const [transcript] = useState(
    "Today we discussed the mobile app development progress. "
    + "The UI design is completed successfully. "
    + "Backend integration will start next week. "
    + "Ali will handle API integration and Sara will perform testing."
  );

  const scale = useRef(new Animated.Value(1)).current;

  const BUTTON_SIZE = 70;
  const ICON_SIZE = 28;


  // Voice animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.15,
          duration: 800,
          useNativeDriver: true
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true
        })
      ])
    ).start();
  }, []);


  // Timer
  useEffect(() => {
    const timer = setInterval(() => setSeconds(p => p + 1), 1000);
    return () => clearInterval(timer);
  }, []);


  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' + s : s}`;
  };


  // Data for Summary Screen
  const meetingData = {
    meetingId,
    title: "Project Discussion",
    duration: formatTime(),
    participants: ["Ali", "Sara", "Ahmed"],
    transcript: transcript
  };


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />


      
      <View style={styles.header}>

        <View>
          <Text style={styles.title}>ConvoBridge</Text>
          <Text style={styles.info}>
            {formatTime()} • ID: {meetingId}
          </Text>
        </View>

        <View style={styles.rec}>
          <View style={styles.dot} />
          <Text style={styles.recText}>REC</Text>
        </View>

      </View>



    
      <View style={styles.voiceArea}>

        <Animated.View
          style={[
            styles.voiceRing,
            { transform: [{ scale }] }
          ]}
        />

        <View style={styles.voiceCircle}>
          <MaterialCommunityIcons
            name="account"
            size={90}
            color="#39A935"
          />
        </View>

        <Text style={styles.speaking}>
          AI Listening...
        </Text>

        <View style={styles.participants}>
          <MaterialCommunityIcons
            name="account-multiple"
            size={18}
            color="#fff"
          />
          <Text style={{ color: '#fff', marginLeft: 5 }}>5</Text>
        </View>

      </View>



      
      <View style={styles.controls}>

        
        <TouchableOpacity
          style={[
            styles.controlBtn,
            { height: BUTTON_SIZE, width: BUTTON_SIZE },
            !micOn && styles.offBtn
          ]}
          onPress={() => setMicOn(!micOn)}
        >
          <Ionicons
            name={micOn ? "mic" : "mic-off"}
            size={ICON_SIZE}
            color="#fff"
          />
        </TouchableOpacity>


        
        <TouchableOpacity
          style={[
            styles.controlBtn,
            { height: BUTTON_SIZE, width: BUTTON_SIZE },
            !camOn && styles.offBtn
          ]}
          onPress={() => setCamOn(!camOn)}
        >
          <Ionicons
            name={camOn ? "videocam" : "videocam-off"}
            size={ICON_SIZE}
            color="#fff"
          />
        </TouchableOpacity>


        
        <TouchableOpacity
          style={[
            styles.endCall,
            { height: BUTTON_SIZE, width: BUTTON_SIZE }
          ]}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="phone-hangup"
            size={ICON_SIZE}
            color="#fff"
          />
        </TouchableOpacity>


      
        <TouchableOpacity
          style={[
            styles.controlBtn,
            { height: BUTTON_SIZE, width: BUTTON_SIZE }
          ]}
          onPress={() => setMenuVisible(true)}
        >
          <MaterialCommunityIcons
            name="dots-vertical"
            size={ICON_SIZE}
            color="#fff"
          />
        </TouchableOpacity>

      </View>



  
      <TouchableOpacity
        style={styles.summaryBtn}
        onPress={() =>
          navigation.navigate('Summary', meetingData)
        }
      >
        <MaterialCommunityIcons
          name="file-document-outline"
          size={22}
          color="#fff"
        />
        <Text style={styles.summaryText}>
          View Live Summary
        </Text>
      </TouchableOpacity>




    
      <Modal visible={menuVisible} transparent animationType="slide">

        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setMenuVisible(false)}
        >

          <View style={styles.menu}>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="monitor-share"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Share Screen</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons
                name="chatbubble-ellipses"
                size={24}
                color="#39A935"
              />
              <Text style={styles.menuText}>Chat</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="account-multiple"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Participants</Text>
            </TouchableOpacity>

          </View>

        </TouchableOpacity>

      </Modal>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#000'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 5
  },

  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  info: {
    color: '#aaa',
    marginTop: 3
  },

  rec: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10
  },

  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: 'red',
    marginRight: 6
  },

  recText: {
    color: '#fff',
    fontSize: 12
  },


  voiceArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  voiceRing: {
    position: 'absolute',
    height: 230,
    width: 230,
    borderRadius: 120,
    borderWidth: 2,
    borderColor: '#39A935'
  },

  voiceCircle: {
    height: 180,
    width: 180,
    borderRadius: 100,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center'
  },

  speaking: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16
  },

  participants: {
    position: 'absolute',
    top: 70,
    right: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },


  controls: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: 22,
    backgroundColor: '#111',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  controlBtn: {
    borderRadius: 40,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center'
  },

  offBtn: {
    backgroundColor: '#FF453A'
  },

  endCall: {
    borderRadius: 40,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10
  },


  summaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#39A935',
    margin: 20,
    paddingVertical: 14,
    borderRadius: 18,
    elevation: 6
  },

  summaryText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 15
  },


  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.7)'
  },

  menu: {
    backgroundColor: '#fff',
    padding: 25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18
  },

  menuText: {
    fontSize: 16,
    marginLeft: 15,
    fontWeight: '600'
  }

});*/

/*import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Modal,
  Animated
} from 'react-native';

import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';


export default function MeetingScreen({ navigation, route }) {

  const meetingId = route?.params?.meetingId || "458-568-921";

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [seconds, setSeconds] = useState(0);


  const [language, setLanguage] = useState("English");

  // Example transcript (AI se later replace hoga)
  const [transcript] = useState(
    "Today we discussed the mobile app development progress. "
    + "The UI design is completed successfully. "
    + "Backend integration will start next week. "
    + "Ali will handle API integration and Sara will perform testing."
  );

  const scale = useRef(new Animated.Value(1)).current;

  const BUTTON_SIZE = 70;
  const ICON_SIZE = 28;


  
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.15,
          duration: 800,
          useNativeDriver: true
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true
        })
      ])
    ).start();
  }, []);



  useEffect(() => {
    const timer = setInterval(() => setSeconds(p => p + 1), 1000);
    return () => clearInterval(timer);
  }, []);


  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' + s : s}`;
  };


  
  const meetingData = {
    meetingId,
    title: "Project Discussion",
    duration: formatTime(),
    participants: ["Ali", "Sara", "Ahmed"],
    transcript: transcript
  };


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />



      
      <View style={styles.header}>

        <View>
          <Text style={styles.title}>ConvoBridge</Text>
          <Text style={styles.info}>
            {formatTime()} • ID: {meetingId}
          </Text>
        </View>

        <View style={styles.rec}>
          <View style={styles.dot} />
          <Text style={styles.recText}>REC</Text>
        </View>

      </View>



      
      <View style={styles.languageBox}>

        <Text style={styles.langLabel}>
          Translation Language
        </Text>

        <View style={styles.langRow}>

          {["English","Urdu","Arabic","French"].map((lang)=>(
            <TouchableOpacity
              key={lang}
              style={[
                styles.langBtn,
                language === lang && styles.langActive
              ]}
              onPress={()=>setLanguage(lang)}
            >
              <Text
                style={[
                  styles.langText,
                  language === lang && {color:"#fff"}
                ]}
              >
                {lang}
              </Text>
            </TouchableOpacity>
          ))}

        </View>

      </View>



      
      <View style={styles.voiceArea}>

        <Animated.View
          style={[
            styles.voiceRing,
            { transform: [{ scale }] }
          ]}
        />

        <View style={styles.voiceCircle}>
          <MaterialCommunityIcons
            name="account"
            size={90}
            color="#39A935"
          />
        </View>

        <Text style={styles.speaking}>
          AI Listening...
        </Text>

        <View style={styles.participants}>
          <MaterialCommunityIcons
            name="account-multiple"
            size={18}
            color="#fff"
          />
          <Text style={{ color: '#fff', marginLeft: 5 }}>5</Text>
        </View>

      </View>



  
      <View style={styles.captionBox}>

        <Text style={styles.captionTitle}>
          Live Captions ({language})
        </Text>

        <Text style={styles.captionText}>
          Today we discussed the mobile app development progress.
          Backend integration will start next week.
        </Text>

      </View>



    
      <View style={styles.aiStatus}>

        <MaterialCommunityIcons
          name="brain"
          size={20}
          color="#39A935"
        />

        

      </View>


      <View style={styles.controls}>

        <TouchableOpacity
          style={[
            styles.controlBtn,
            { height: BUTTON_SIZE, width: BUTTON_SIZE },
            !micOn && styles.offBtn
          ]}
          onPress={() => setMicOn(!micOn)}
        >
          <Ionicons
            name={micOn ? "mic" : "mic-off"}
            size={ICON_SIZE}
            color="#fff"
          />
        </TouchableOpacity>



        <TouchableOpacity
          style={[
            styles.controlBtn,
            { height: BUTTON_SIZE, width: BUTTON_SIZE },
            !camOn && styles.offBtn
          ]}
          onPress={() => setCamOn(!camOn)}
        >
          <Ionicons
            name={camOn ? "videocam" : "videocam-off"}
            size={ICON_SIZE}
            color="#fff"
          />
        </TouchableOpacity>



        <TouchableOpacity
          style={[
            styles.endCall,
            { height: BUTTON_SIZE, width: BUTTON_SIZE }
          ]}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons
            name="phone-hangup"
            size={ICON_SIZE}
            color="#fff"
          />
        </TouchableOpacity>



        <TouchableOpacity
          style={[
            styles.controlBtn,
            { height: BUTTON_SIZE, width: BUTTON_SIZE }
          ]}
          onPress={() => setMenuVisible(true)}
        >
          <MaterialCommunityIcons
            name="dots-vertical"
            size={ICON_SIZE}
            color="#fff"
          />
        </TouchableOpacity>

      </View>



    
      <TouchableOpacity
        style={styles.summaryBtn}
        onPress={() =>
          navigation.navigate('Summary', meetingData)
        }
      >
        <MaterialCommunityIcons
          name="file-document-outline"
          size={22}
          color="#fff"
        />
        <Text style={styles.summaryText}>
          View Live Summary
        </Text>
      </TouchableOpacity>




      
      <Modal visible={menuVisible} transparent animationType="slide">

        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setMenuVisible(false)}
        >

          <View style={styles.menu}>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="monitor-share"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Share Screen</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons
                name="chatbubble-ellipses"
                size={24}
                color="#39A935"
              />
              <Text style={styles.menuText}>Chat</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons
                name="account-multiple"
                size={26}
                color="#39A935"
              />
              <Text style={styles.menuText}>Participants</Text>
            </TouchableOpacity>

          </View>

        </TouchableOpacity>

      </Modal>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#000'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 5
  },

  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  info: {
    color: '#aaa',
    marginTop: 3
  },

  rec: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10
  },

  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: 'red',
    marginRight: 6
  },

  recText: {
    color: '#fff',
    fontSize: 12
  },



  languageBox:{
    paddingHorizontal:20,
    marginBottom:10
  },

  langLabel:{
    color:'#aaa',
    marginBottom:6
  },

  langRow:{
    flexDirection:'row',
    flexWrap:'wrap'
  },

  langBtn:{
    backgroundColor:'#1C1C1E',
    paddingHorizontal:12,
    paddingVertical:6,
    borderRadius:14,
    marginRight:8,
    marginBottom:8
  },

  langActive:{
    backgroundColor:'#39A935'
  },

  langText:{
    color:'#ccc',
    fontSize:12
  },



  voiceArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  voiceRing: {
    position: 'absolute',
    height: 230,
    width: 230,
    borderRadius: 120,
    borderWidth: 2,
    borderColor: '#39A935'
  },

  voiceCircle: {
    height: 180,
    width: 180,
    borderRadius: 100,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center'
  },

  speaking: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16
  },

  participants: {
    position: 'absolute',
    top: 70,
    right: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },



  captionBox:{
    backgroundColor:'#111',
    marginHorizontal:20,
    padding:15,
    borderRadius:18,
    marginBottom:10
  },

  captionTitle:{
    color:'#39A935',
    fontWeight:'bold',
    marginBottom:6
  },

  captionText:{
    color:'#ddd',
    lineHeight:18
  },



  aiStatus:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginBottom:10
  },

  aiText:{
    color:'#39A935',
    marginLeft:6,
    fontSize:12
  },



  controls: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: 22,
    backgroundColor: '#111',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  controlBtn: {
    borderRadius: 40,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center'
  },

  offBtn: {
    backgroundColor: '#FF453A'
  },

  endCall: {
    borderRadius: 40,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10
  },



  summaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#39A935',
    margin: 20,
    paddingVertical: 14,
    borderRadius: 18,
    elevation: 6
  },

  summaryText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 15
  },



  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.7)'
  },

  menu: {
    backgroundColor: '#fff',
    padding: 25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18
  },

  menuText: {
    fontSize: 16,
    marginLeft: 15,
    fontWeight: '600'
  }

});*/

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Modal,
  Animated,
  ScrollView
} from 'react-native';

import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../config/firebase";

export default function MeetingScreen({ navigation, route }) {

  const meetingId = route?.params?.meetingId || "458-568-921";

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [participantsVisible, setParticipantsVisible] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [language, setLanguage] = useState("English");
  const [participants, setParticipants] = useState([]);

  const scale = useRef(new Animated.Value(1)).current;

  const BUTTON_SIZE = 70;
  const ICON_SIZE = 28;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.15, duration: 800, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSeconds(p => p + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!meetingId) return;

    const unsub = onSnapshot(
      collection(db, "meetings", meetingId, "participants"),
      (snapshot) => {
        const list = snapshot.docs.map(doc => doc.data());
        setParticipants(list);
      }
    );

    return () => unsub();
  }, [meetingId]);

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' + s : s}`;
  };

  const meetingData = {
    meetingId,
    title: "Project Discussion",
    duration: formatTime(),
    participants: participants.map(p => p.name || "User"),
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />

      
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>ConvoBridge</Text>
          <Text style={styles.info}>
            {formatTime()} • ID: {meetingId}
          </Text>
        </View>

        <View style={styles.rec}>
          <View style={styles.dot} />
          <Text style={styles.recText}>REC</Text>
        </View>
      </View>

      
      <View style={styles.languageBox}>
        <Text style={styles.langLabel}>Translation Language</Text>

        <View style={styles.langRow}>
          {["English","Urdu","Arabic","French"].map((lang)=>(
            <TouchableOpacity
              key={lang}
              style={[styles.langBtn, language === lang && styles.langActive]}
              onPress={()=>setLanguage(lang)}
            >
              <Text style={[styles.langText, language === lang && {color:"#fff"}]}>
                {lang}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      
      <View style={styles.voiceArea}>
        <Animated.View style={[styles.voiceRing,{ transform: [{ scale }] }]} />

        <View style={styles.voiceCircle}>
          <MaterialCommunityIcons name="account" size={90} color="#39A935" />
        </View>

        <Text style={styles.speaking}>AI Listening...</Text>

        <TouchableOpacity
          style={styles.participants}
          onPress={()=>setParticipantsVisible(true)}
        >
          <MaterialCommunityIcons name="account-multiple" size={18} color="#fff" />
          <Text style={styles.participantCount}>{participants.length}</Text>
        </TouchableOpacity>
      </View>

      
      <View style={styles.controls}>

        <TouchableOpacity
          style={[styles.controlBtn,{height:BUTTON_SIZE,width:BUTTON_SIZE},!micOn && styles.offBtn]}
          onPress={()=>setMicOn(!micOn)}
        >
          <Ionicons name={micOn ? "mic" : "mic-off"} size={ICON_SIZE} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlBtn,{height:BUTTON_SIZE,width:BUTTON_SIZE},!camOn && styles.offBtn]}
          onPress={()=>setCamOn(!camOn)}
        >
          <Ionicons name={camOn ? "videocam" : "videocam-off"} size={ICON_SIZE} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.endCall,{height:BUTTON_SIZE,width:BUTTON_SIZE}]}
          onPress={()=>navigation.goBack()}
        >
          <MaterialCommunityIcons name="phone-hangup" size={ICON_SIZE} color="#fff" />
        </TouchableOpacity>

      
        <TouchableOpacity
          style={[styles.controlBtn,{height:BUTTON_SIZE,width:BUTTON_SIZE}]}
          onPress={()=>setMenuVisible(true)}
        >
          <MaterialCommunityIcons name="dots-vertical" size={ICON_SIZE} color="#fff" />
        </TouchableOpacity>

      </View>

    
      <TouchableOpacity
        style={styles.summaryBtn}
        onPress={()=>navigation.navigate('Summary', meetingData)}
      >
        <MaterialCommunityIcons name="file-document-outline" size={22} color="#fff" />
        <Text style={styles.summaryText}>View Live Summary</Text>
      </TouchableOpacity>

      
      <Modal visible={menuVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.whiteModal}>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons name="message-text" size={22} color="#39A935" />
              <Text style={styles.menuTextDark}>Chat Messages</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={()=>{
                setMenuVisible(false);
                setParticipantsVisible(true);
              }}
            >
              <MaterialCommunityIcons name="account-group" size={22} color="#39A935" />
              <Text style={styles.menuTextDark}>Participants</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons name="information" size={22} color="#39A935" />
              <Text style={styles.menuTextDark}>Meeting Info</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={()=>setMenuVisible(false)}
            >
              <Text style={{color:'#fff'}}>Close</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    
      <Modal visible={participantsVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.whiteModal}>

            <Text style={styles.modalTitleDark}>Participants</Text>

            <ScrollView>
              {participants.map((p, index)=>(
                <View key={index} style={styles.participantItem}>
                  <MaterialCommunityIcons name="account-circle" size={26} color="#39A935" />
                  <Text style={styles.participantTextDark}>
                    {p.name || p.email || "User"}
                  </Text>
                </View>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={()=>setParticipantsVisible(false)}
            >
              <Text style={{color:'#fff'}}>Close</Text>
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
  backgroundColor:'#000' 
},

header:{ 
  flexDirection:'row',
   justifyContent:'space-between',
    alignItems:'center',
     padding:20 
    },

title:{
   color:'#fff',
    fontSize:20, 
    fontWeight:'bold' 
  },

info:{ 
  color:'#aaa'
 },

rec:{ 
  flexDirection:'row', 
  backgroundColor:'#1C1C1E', 
  padding:6, 
  borderRadius:10 
},

dot:{ 
  height:8,
  width:8,
  borderRadius:4,
  backgroundColor:'red',
  marginRight:5
 },

recText:{ 
  color:'#fff',
   fontSize:12
   },

languageBox:{ 
  paddingHorizontal:20
 },

langLabel:{
   color:'#aaa',
    marginBottom:5 
  },

langRow:{ 
  flexDirection:'row', 
  flexWrap:'wrap' 
},

langBtn:{ 
  backgroundColor:'#1C1C1E',
   padding:6,
    borderRadius:12, 
    margin:4
   },

langActive:{ 
  backgroundColor:'#39A935'
 },

langText:{ 
  color:'#ccc', 
  fontSize:12 
},

voiceArea:{ 
  flex:1, 
  justifyContent:'center', 
  alignItems:'center'
 },

voiceRing:{ 
  position:'absolute',
   height:230, 
   width:230, 
   borderRadius:120, 
   borderWidth:2, 
   borderColor:'#39A935'
   },

voiceCircle:{
   height:180,
   width:180,
   borderRadius:100,
   backgroundColor:'#111',
   justifyContent:'center',
   alignItems:'center' 
  },

speaking:{ 
  color:'#fff',
   marginTop:20 
  },

participants:{ 
  position:'absolute', 
  top:70,
  right:60,
  flexDirection:'row',
  backgroundColor:'#2C2C2E',
  padding:6,
  borderRadius:12 
},

participantCount:{
   color:'#fff',
    marginLeft:5
   },

controls:{ 
  flexDirection:'row', 
  justifyContent:'space-evenly', 
  padding:20, 
  backgroundColor:'#111',
   borderTopLeftRadius:30,
    borderTopRightRadius:30
   },

controlBtn:{ 
  borderRadius:40, 
  backgroundColor:'#2C2C2E', 
  justifyContent:'center',
   alignItems:'center' 
  },

offBtn:{ 
  backgroundColor:'#FF453A'
 },

endCall:{ 
  borderRadius:40, 
  backgroundColor:'#FF3B30', 
  justifyContent:'center', 
  alignItems:'center'
 },

summaryBtn:{ 
  flexDirection:'row', 
  justifyContent:'center',
   alignItems:'center',
    backgroundColor:'#39A935',
     margin:20, 
     padding:14, 
     borderRadius:18 
    },

summaryText:{ 
  color:'#fff',
   marginLeft:8, 
   fontWeight:'bold' 
  },

modalOverlay:{
  flex:1,
  justifyContent:'flex-end',
  backgroundColor:'rgba(0,0,0,0.5)'
},

whiteModal:{
  backgroundColor:'#fff',
  padding:20,
  borderTopLeftRadius:25,
  borderTopRightRadius:25,
  maxHeight:'60%'
},

menuItem:{
  flexDirection:'row',
  alignItems:'center',
  paddingVertical:15,
  borderBottomWidth:1,
  borderBottomColor:'#eee'
},

menuTextDark:{
  color:'#000',
  fontSize:16,
  marginLeft:15,
  fontWeight:'600'
},

modalTitleDark:{
  color:'#000',
  fontSize:18,
  fontWeight:'bold',
  marginBottom:10
},

participantItem:{
  flexDirection:'row',
  alignItems:'center',
  marginVertical:8
},

participantTextDark:{
  color:'#000',
  marginLeft:10
},

closeBtn:{
  backgroundColor:'#39A935',
  padding:12,
  borderRadius:10,
  alignItems:'center',
  marginTop:15
}

});


