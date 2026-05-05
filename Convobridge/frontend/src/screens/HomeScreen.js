/*import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function HomeScreen({ navigation }) {

  // Dummy upcoming meetings
  const meetings = [
    { id: '1', title: 'Team Sync', time: 'Today, 10:00 AM' },
    { id: '2', title: 'Client Call', time: 'Today, 2:00 PM' },
    { id: '3', title: 'Project Update', time: 'Tomorrow, 11:00 AM' },
  ];

  const renderMeeting = ({ item }) => (
    <View style={styles.meetingCard}>
      <View>
        <Text style={styles.meetingTitle}>{item.title}</Text>
        <Text style={styles.meetingTime}>{item.time}</Text>
      </View>
      <TouchableOpacity style={styles.joinBtn}>
        <Text style={styles.joinText}>Join</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#3BA935" barStyle="light-content"/>

      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ConvoBridge</Text>
        <TouchableOpacity onPress={() => alert('Profile')}>
          <Feather name="user" size={26} color="#fff"/>
        </TouchableOpacity>
      </View>

    
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn}>
          <FontAwesome5 name="video" size={26} color="#fff"/>
          <Text style={styles.actionText}>New Meeting</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <MaterialCommunityIcons name="account-arrow-right" size={26} color="#fff"/>
          <Text style={styles.actionText}>Join Meeting</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Feather name="calendar" size={26} color="#fff"/>
          <Text style={styles.actionText}>Schedule</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Feather name="clipboard" size={26} color="#fff"/>
          <Text style={styles.actionText}>History</Text>
        </TouchableOpacity>
      </View>

      
      <View style={styles.secondaryActions}>
        <TouchableOpacity style={styles.iconBtn}>
          <MaterialCommunityIcons name="robot" size={28} color="#39A935"/>
          <Text style={styles.iconText}>Chatbot</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBtn}>
          <MaterialCommunityIcons name="file-document-outline" size={28} color="#39A935"/>
          <Text style={styles.iconText}>Summary</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="user" size={28} color="#39A935"/>
          <Text style={styles.iconText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="clock" size={28} color="#39A935"/>
          <Text style={styles.iconText}>History</Text>
        </TouchableOpacity>
      </View>

      
      <View style={styles.meetings}>
        <Text style={styles.sectionTitle}>Upcoming Meetings</Text>
        <FlatList
          data={meetings}
          renderItem={renderMeeting}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 50 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#f5f5f5'
  },

  header:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    backgroundColor:'#3BA935',
    paddingHorizontal:20,
    paddingVertical:15
  },

  headerTitle:{
    color:'#fff',
    fontSize:22,
    fontWeight:'bold'
  },

  actions:{
    flexDirection:'row',
    flexWrap:'wrap',
    justifyContent:'space-between',
    paddingHorizontal:20,
    marginTop:15
  },

  actionBtn:{
    width:'48%',
    backgroundColor:'#39A935',
    height:100,
    borderRadius:16,
    justifyContent:'center',
    alignItems:'center',
    marginBottom:15,
    elevation:5
  },

  actionText:{
    color:'#fff',
    fontSize:14,
    fontWeight:'600',
    marginTop:8
  },

  secondaryActions:{
    flexDirection:'row',
    justifyContent:'space-around',
    marginTop:10,
    marginBottom:15
  },

  iconBtn:{
    backgroundColor:'#fff',
    width:70,
    height:90,
    borderRadius:14,
    justifyContent:'center',
    alignItems:'center',
    elevation:3
  },

  iconText:{
    fontSize:12,
    marginTop:5,
    fontWeight:'600',
    color:'#333'
  },

  meetings:{
    flex:1,
    paddingHorizontal:20
  },

  sectionTitle:{
    fontSize:18,
    fontWeight:'bold',
    color:'#333',
    marginBottom:10
  },

  meetingCard:{
    backgroundColor:'#fff',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    padding:15,
    borderRadius:14,
    marginBottom:12,
    elevation:2
  },

  meetingTitle:{
    fontSize:16,
    fontWeight:'600',
    color:'#333'
  },

  meetingTime:{
    fontSize:13,
    color:'#777',
    marginTop:4
  },

  joinBtn:{
    backgroundColor:'#3BA935',
    paddingVertical:6,
    paddingHorizontal:14,
    borderRadius:10
  },

  joinText:{
    color:'#fff',
    fontWeight:'bold'
  }
});*/


/*import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar 
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      
      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>

    
      <View style={styles.header}>
        <Text style={styles.logo}>ConvoBridge</Text>
        <Icon name="notifications" size={26} color="#fff" />
      </View>

      <View style={styles.content}>

        
        <View style={styles.grid}>

          <TouchableOpacity style={styles.card}>
            <Icon name="smart-toy" size={30} color="#39A935"/>
            <Text style={styles.cardText}>Chatbot</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="summarize" size={30} color="#39A935"/>
            <Text style={styles.cardText}>Summary</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="history" size={30} color="#39A935"/>
            <Text style={styles.cardText}>History</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="person" size={30} color="#39A935"/>
            <Text style={styles.cardText}>Profile</Text>
          </TouchableOpacity>

        </View>

      
        <View style={styles.bottomSection}>

          
          <TouchableOpacity style={styles.primaryBtn}>
            <Icon name="video-call" size={28} color="#fff"/>
            <Text style={styles.primaryText}>Create Meeting</Text>
          </TouchableOpacity>

        
          <TouchableOpacity style={styles.secondaryBtn}>
            <Icon name="group-add" size={26} color="#39A935"/>
            <Text style={styles.secondaryText}>Join Meeting</Text>
          </TouchableOpacity>

        </View>

      </View>

      
      <TouchableOpacity style={styles.floatingBtn}>
        <Icon name="add" size={32} color="#fff"/>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#F4F6F8'
  },

  
  header:{
    backgroundColor:'#39A935',
    paddingVertical:20,
    paddingHorizontal:20,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    borderBottomLeftRadius:40,
    borderBottomRightRadius:40,
    elevation:8
  },

  logo:{
    fontSize:24,
    color:'#fff',
    fontWeight:'bold',
    letterSpacing:1
  },

  
  content:{
    flex:1,
    padding:20,
    justifyContent:'space-between' // ⭐ pushes buttons down automatically
  },


  grid:{
    flexDirection:'row',
    flexWrap:'wrap',
    justifyContent:'space-between'
  },

  card:{
    width:'47%',
    height:120,
    backgroundColor:'#fff',
    borderRadius:18,
    justifyContent:'center',
    alignItems:'center',
    marginBottom:18,
    elevation:3
  },

  cardText:{
    marginTop:8,
    fontWeight:'600',
    fontSize:15,
    color:'#333'
  },

  
  bottomSection:{
    marginBottom:20
  },

  
  primaryBtn:{
    backgroundColor:'#39A935',
    height:70,
    borderRadius:16,
    justifyContent:'center',
    alignItems:'center',
    flexDirection:'row',
    marginBottom:15,
    elevation:4
  },

  primaryText:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold',
    marginLeft:10
  },

  
  secondaryBtn:{
    borderWidth:2,
    borderColor:'#39A935',
    height:65,
    borderRadius:16,
    justifyContent:'center',
    alignItems:'center',
    flexDirection:'row'
  },

  secondaryText:{
    color:'#39A935',
    fontSize:17,
    fontWeight:'bold',
    marginLeft:10
  },

  
  floatingBtn:{
    position:'absolute',
    bottom:30,
    right:25,
    backgroundColor:'#39A935',
    width:65,
    height:65,
    borderRadius:35,
    justifyContent:'center',
    alignItems:'center',
    elevation:8
  }

});*/


/*import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar 
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      
      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>

    
      <View style={styles.header}>
        <Text style={styles.logo}>ConvoBridge</Text>
        <Icon name="notifications" size={26} color="#fff" />
      </View>

      
      <View style={styles.content}>

    
        <TouchableOpacity style={styles.primaryBtn}>
          <Icon name="video-call" size={28} color="#fff"/>
          <Text style={styles.primaryText}>Create Meeting</Text>
        </TouchableOpacity>

    
        <TouchableOpacity style={styles.secondaryBtn}>
          <Icon name="group-add" size={26} color="#39A935"/>
          <Text style={styles.secondaryText}>Join Meeting</Text>
        </TouchableOpacity>

        
        <View style={styles.grid}>

          <TouchableOpacity style={styles.card}>
            <Icon name="smart-toy" size={30} color="#39A935"/>
            <Text style={styles.cardText}>Chatbot</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="summarize" size={30} color="#39A935"/>
            <Text style={styles.cardText}>Summary</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="history" size={30} color="#39A935"/>
            <Text style={styles.cardText}>History</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="person" size={30} color="#39A935"/>
            <Text style={styles.cardText}>Profile</Text>
          </TouchableOpacity>

        </View>

      </View>

    
      <TouchableOpacity style={styles.floatingBtn}>
        <Icon name="add" size={32} color="#fff"/>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#F4F6F8'
  },


  header:{
    backgroundColor:'#39A935',
    paddingVertical:20,
    paddingHorizontal:20,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    borderBottomLeftRadius:40,
    borderBottomRightRadius:40,
    elevation:8
  },

  logo:{
    fontSize:24,
    color:'#fff',
    fontWeight:'bold',
    letterSpacing:1
  },

  
  content:{
    flex:1,
    padding:20
  },

  
  primaryBtn:{
    backgroundColor:'#39A935',
    height:70,
    borderRadius:16,
    justifyContent:'center',
    alignItems:'center',
    flexDirection:'row',
    marginBottom:20,
    elevation:4
  },

  primaryText:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold',
    marginLeft:10
  },

  
  secondaryBtn:{
    borderWidth:2,
    borderColor:'#39A935',
    height:65,
    borderRadius:16,
    justifyContent:'center',
    alignItems:'center',
    flexDirection:'row',
    marginBottom:30
  },

  secondaryText:{
    color:'#39A935',
    fontSize:17,
    fontWeight:'bold',
    marginLeft:10
  },


  grid:{
    flexDirection:'row',
    flexWrap:'wrap',
    justifyContent:'space-between'
  },

  card:{
    width:'47%',
    height:120,
    backgroundColor:'#fff',
    borderRadius:18,
    justifyContent:'center',
    alignItems:'center',
    marginBottom:18,
    elevation:3
  },

  cardText:{
    marginTop:8,
    fontWeight:'600',
    fontSize:15,
    color:'#333'
  },

  
  floatingBtn:{
    position:'absolute',
    bottom:30,
    right:25,
    backgroundColor:'#39A935',
    width:65,
    height:65,
    borderRadius:35,
    justifyContent:'center',
    alignItems:'center',
    elevation:8
  }

});*/


/*import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar 
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      
      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>

      
      <View style={{height:15}} />

    
      <View style={styles.header}>
        <Text style={styles.logo}>ConvoBridge</Text>
        <Icon name="notifications" size={26} color="#fff" />
      </View>

      
      <View style={styles.content}>

        
        <View style={{height:25}} />

        
        <TouchableOpacity style={styles.primaryBtn}>
          <Icon name="video-call" size={28} color="#fff"/>
          <Text style={styles.primaryText}>Create Meeting</Text>
        </TouchableOpacity>

        
        <TouchableOpacity style={styles.secondaryBtn}>
          <Icon name="group-add" size={26} color="#39A935"/>
          <Text style={styles.secondaryText}>Join Meeting</Text>
        </TouchableOpacity>

        
        <View style={styles.grid}>

          <TouchableOpacity style={styles.card}>
            <Icon name="smart-toy" size={30} color="#39A935"/>
            <Text style={styles.cardText}>Chatbot</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="summarize" size={30} color="#39A935"/>
            <Text style={styles.cardText}>Summary</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="history" size={30} color="#39A935"/>
            <Text style={styles.cardText}>History</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="person" size={30} color="#39A935"/>
            <Text style={styles.cardText}>Profile</Text>
          </TouchableOpacity>

        </View>

      </View>

      
      <TouchableOpacity style={styles.floatingBtn}>
        <Icon name="add" size={32} color="#fff"/>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#F4F6F8'
  },

  
  header:{
    marginTop:10, // ✅ pushes green section down
    backgroundColor:'#39A935',
    paddingVertical:22,
    paddingHorizontal:20,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    borderBottomLeftRadius:45,
    borderBottomRightRadius:45,
    elevation:10
  },

  logo:{
    fontSize:26,
    color:'#fff',
    fontWeight:'bold',
    letterSpacing:1.2
  },


  content:{
    flex:1,
    padding:20,
    marginTop:10 // ✅ pushes buttons slightly down
  },

  
  primaryBtn:{
    backgroundColor:'#39A935',
    height:72,
    borderRadius:18,
    justifyContent:'center',
    alignItems:'center',
    flexDirection:'row',
    marginBottom:20,
    elevation:5
  },

  primaryText:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold',
    marginLeft:10
  },

  
  secondaryBtn:{
    borderWidth:2,
    borderColor:'#39A935',
    height:68,
    borderRadius:18,
    justifyContent:'center',
    alignItems:'center',
    flexDirection:'row',
    marginBottom:32
  },

  secondaryText:{
    color:'#39A935',
    fontSize:17,
    fontWeight:'bold',
    marginLeft:10
  },


  grid:{
    flexDirection:'row',
    flexWrap:'wrap',
    justifyContent:'space-between'
  },

  card:{
    width:'47%',
    height:125,
    backgroundColor:'#fff',
    borderRadius:20,
    justifyContent:'center',
    alignItems:'center',
    marginBottom:18,
    elevation:4
  },

  cardText:{
    marginTop:10,
    fontWeight:'600',
    fontSize:15,
    color:'#333'
  },

  
  floatingBtn:{
    position:'absolute',
    bottom:30,
    right:25,
    backgroundColor:'#39A935',
    width:68,
    height:68,
    borderRadius:40,
    justifyContent:'center',
    alignItems:'center',
    elevation:10
  }

});*/


/*import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HomeScreen() {

  const FeatureCard = ({icon, title, subtitle}) => (
    <TouchableOpacity style={styles.card}>
      <View style={styles.iconBox}>
        <MaterialCommunityIcons name={icon} size={26} color="#39A935"/>
      </View>

      <View style={{flex:1}}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSub}>{subtitle}</Text>
      </View>

      <MaterialCommunityIcons
        name="chevron-right"
        size={24}
        color="#999"
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        

        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome Back 👋</Text>
            <Text style={styles.appName}>ConvoBridge</Text>
          </View>

          <TouchableOpacity>
            <MaterialCommunityIcons
              name="account-circle"
              size={42}
              color="#39A935"
            />
          </TouchableOpacity>
        </View>



    

        <LinearGradient
          colors={['#39A935','#2F8E2B']}
          style={styles.hero}
        >
          <MaterialCommunityIcons
            name="video-plus"
            size={34}
            color="#fff"
          />

          <Text style={styles.heroTitle}>
            Start New Meeting
          </Text>

          <Text style={styles.heroSub}>
            AI summaries, live translation, and smart captions — all in one place.
          </Text>

          <TouchableOpacity style={styles.heroBtn}>
            <Text style={{color:'#39A935',fontWeight:'bold'}}>
              Create Meeting
            </Text>
          </TouchableOpacity>
        </LinearGradient>



  

        <Text style={styles.section}>
          Smart Features
        </Text>

        <FeatureCard
          icon="robot-outline"
          title="AI Chatbot"
          subtitle="Ask anything during meetings"
        />

        <FeatureCard
          icon="file-document-outline"
          title="Meeting Summaries"
          subtitle="Auto-generated notes in seconds"
        />

        <FeatureCard
          icon="chat-processing-outline"
          title="Live Translation"
          subtitle="Break language barriers instantly"
        />

        <FeatureCard
          icon="account"
          title="Profile"
          subtitle="Manage your account"
        />


      

        <View style={styles.statusCard}>
          <View style={styles.liveDot}/>
          <Text style={{fontWeight:'600'}}>
            AI Engine Running Smoothly
          </Text>
        </View>

      </ScrollView>



  

      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons
          name="video"
          size={28}
          color="#fff"
        />
      </TouchableOpacity>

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
    justifyContent:'space-between',
    alignItems:'center',
    marginBottom:25
  },

  greeting:{
    color:'#777',
    fontSize:15
  },

  appName:{
    fontSize:26,
    fontWeight:'bold',
    color:'#111'
  },

  hero:{
    borderRadius:28,
    padding:24,
    marginBottom:30
  },

  heroTitle:{
    color:'#fff',
    fontSize:22,
    fontWeight:'bold',
    marginTop:10
  },

  heroSub:{
    color:'#E7FFE6',
    marginVertical:10,
    lineHeight:20
  },

  heroBtn:{
    backgroundColor:'#fff',
    alignSelf:'flex-start',
    paddingVertical:10,
    paddingHorizontal:18,
    borderRadius:12,
    marginTop:10
  },

  section:{
    fontSize:20,
    fontWeight:'bold',
    marginBottom:14
  },

  card:{
    flexDirection:'row',
    alignItems:'center',
    backgroundColor:'#FFFFFF',
    padding:16,
    borderRadius:18,
    marginBottom:12,

    shadowColor:'#000',
    shadowOpacity:0.05,
    shadowRadius:10,
    elevation:3
  },

  iconBox:{
    width:48,
    height:48,
    borderRadius:14,
    backgroundColor:'#F3FFF0',
    justifyContent:'center',
    alignItems:'center',
    marginRight:14
  },

  cardTitle:{
    fontWeight:'bold',
    fontSize:16
  },

  cardSub:{
    color:'#777',
    fontSize:13
  },

  statusCard:{
    marginTop:20,
    backgroundColor:'#F3FFF0',
    padding:16,
    borderRadius:16,
    flexDirection:'row',
    alignItems:'center',
    marginBottom:100
  },

  liveDot:{
    width:10,
    height:10,
    borderRadius:20,
    backgroundColor:'#39A935',
    marginRight:8
  },

  fab:{
    position:'absolute',
    bottom:25,
    right:20,
    width:65,
    height:65,
    borderRadius:35,
    backgroundColor:'#39A935',
    justifyContent:'center',
    alignItems:'center',
    elevation:10
  }

});*/

/*import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HomeScreen() {

  const ActionCard = ({icon, title}) => (
    <TouchableOpacity style={styles.actionCard}>
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons name={icon} size={26} color="#39A935"/>
      </View>
      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );

  const StatCard = ({number, label}) => (
    <View style={styles.statCard}>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        

        <View style={styles.header}>
          <View>
            <Text style={styles.smallText}>Welcome Back</Text>
            <Text style={styles.logo}>ConvoBridge</Text>
          </View>

          <TouchableOpacity style={styles.profile}>
            <MaterialCommunityIcons name="account" size={26} color="#39A935"/>
          </TouchableOpacity>
        </View>



        

        <View style={{marginBottom:70}}>
          <LinearGradient
            colors={['#39A935','#2E8B2B']}
            style={styles.hero}
          >

            <Text style={styles.heroTitle}>
              Smart Meeting Hub
            </Text>

            <Text style={styles.heroSub}>
              AI summaries • Live translation • Smart captions
            </Text>


          

            <View style={styles.heroBtnRow}>

              <TouchableOpacity style={styles.createBtn}>
                <MaterialCommunityIcons name="video-plus" size={22} color="#39A935"/>
                <Text style={styles.createText}>Create</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.joinBtn}>
                <MaterialCommunityIcons name="account-multiple-plus" size={22} color="#fff"/>
                <Text style={styles.joinText}>Join</Text>
              </TouchableOpacity>

            </View>

          </LinearGradient>



        

          <View style={styles.statsContainer}>
            <StatCard number="32" label="Meetings"/>
            <StatCard number="21h" label="Time Saved"/>
            <StatCard number="98%" label="Accuracy"/>
          </View>

        </View>



    

        <Text style={styles.section}>
          Quick Actions
        </Text>

        <View style={styles.actionsRow}>
          <ActionCard icon="robot-outline" title="AI Chat"/>
          <ActionCard icon="file-document-outline" title="Summary"/>
          <ActionCard icon="translate" title="Translate"/>
        </View>

        <View style={styles.actionsRow}>
          <ActionCard icon="calendar-clock" title="Schedule"/>
          <ActionCard icon="history" title="History"/>
          <ActionCard icon="account-circle" title="Profile"/>
        </View>



        

        <LinearGradient
          colors={['#F4FFF2','#FFFFFF']}
          style={styles.aiCard}
        >
          <MaterialCommunityIcons
            name="brain"
            size={40}
            color="#39A935"
          />

          <View style={{marginLeft:15}}>
            <Text style={styles.aiTitle}>
              AI Assistant Active
            </Text>

            <Text style={styles.aiSub}>
              Ready to generate insights & summaries
            </Text>
          </View>

        </LinearGradient>

      </ScrollView>



    

      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons name="video" size={30} color="#fff"/>
      </TouchableOpacity>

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
  justifyContent:'space-between',
  alignItems:'center',
  marginBottom:20
},

smallText:{
  color:'#777'
},

logo:{
  fontSize:30,
  fontWeight:'bold',
  color:'#111'
},

profile:{
  height:46,
  width:46,
  borderRadius:23,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center'
},





hero:{
  borderRadius:38,
  padding:26,
  paddingBottom:30
},

heroTitle:{
  color:'#fff',
  fontSize:24,
  fontWeight:'bold'
},

heroSub:{
  color:'#E8FFE6',
  marginTop:6
},

heroBtnRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginTop:18
},

createBtn:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'#fff',
  paddingVertical:12,
  paddingHorizontal:20,
  borderRadius:14
},

createText:{
  marginLeft:6,
  fontWeight:'bold',
  color:'#39A935'
},

joinBtn:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'rgba(255,255,255,0.25)',
  paddingVertical:12,
  paddingHorizontal:24,
  borderRadius:14
},

joinText:{
  marginLeft:6,
  fontWeight:'bold',
  color:'#fff'
},



statsContainer:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginTop:-30
},

statCard:{
  width:'31%',
  backgroundColor:'#fff',
  padding:14,
  borderRadius:18,
  alignItems:'center',

  shadowColor:'#000',
  shadowOpacity:0.08,
  shadowRadius:10,
  elevation:6
},

statNumber:{
  fontWeight:'bold',
  fontSize:18
},

statLabel:{
  color:'#777',
  fontSize:12
},



section:{
  fontSize:20,
  fontWeight:'bold',
  marginBottom:14
},

actionsRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginBottom:18
},

actionCard:{
  width:'30%',
  alignItems:'center'
},

iconWrap:{
  height:60,
  width:60,
  borderRadius:18,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center',
  elevation:4
},

actionText:{
  marginTop:6,
  fontWeight:'600'
},



aiCard:{
  flexDirection:'row',
  alignItems:'center',
  padding:20,
  borderRadius:24,
  marginTop:10,
  marginBottom:100
},

aiTitle:{
  fontWeight:'bold',
  fontSize:16
},

aiSub:{
  color:'#666'
},


fab:{
  position:'absolute',
  bottom:25,
  right:20,
  width:72,
  height:72,
  borderRadius:40,
  backgroundColor:'#39A935',
  justifyContent:'center',
  alignItems:'center',
  elevation:12
}

});*/


/*import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HomeScreen({navigation}) {

  const ActionCard = ({icon, title}) => (
    <TouchableOpacity style={styles.actionCard}>
      <LinearGradient
        colors={['#F7FFF6','#FFFFFF']}
        style={styles.iconWrap}
      >
        <MaterialCommunityIcons name={icon} size={26} color="#39A935"/>
      </LinearGradient>

      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );

  const StatCard = ({number, label}) => (
    <View style={styles.statCard}>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>


        <View style={styles.header}>
          <View>
            
            <Text style={styles.logo}>ConvoBridge</Text>
          </View>

          <TouchableOpacity style={styles.profile}>
            <MaterialCommunityIcons name="account" size={26} color="#39A935"/>
          </TouchableOpacity>
        </View>

        <LinearGradient
          colors={['#39A935','#2E8B2B']}
          style={styles.hero}
        >

          <Text style={styles.heroTitle}>
            Smart Meeting Hub
          </Text>

          <Text style={styles.heroSub}>
            AI summaries • Live translation • Smart captions
          </Text>


          <View style={styles.heroBtnRow}>

            

            <TouchableOpacity
  style={styles.createBtn}
  onPress={() => navigation.navigate('CreateJoinMeeting')}
>
  <MaterialCommunityIcons 
    name="video-plus" 
    size={20} 
    color="#39A935"
  />

  <Text style={styles.createText}>
    Create Meeting
  </Text>

</TouchableOpacity>


            <TouchableOpacity style={styles.joinBtn}>
              <MaterialCommunityIcons name="account-multiple-plus" size={20} color="#fff"/>
              <Text style={styles.joinText}>Join</Text>
            </TouchableOpacity>

          </View>

        </LinearGradient>

        <View style={styles.statsContainer}>
          <StatCard number="32" label="Meetings"/>
          <StatCard number="21h" label="Time Saved"/>
          <StatCard number="98%" label="Accuracy"/>
        </View>


        <Text style={styles.section}>
          Quick Actions
        </Text>

        <View style={styles.actionsRow}>
          <ActionCard icon="robot-outline" title="AI Chat"/>
          <ActionCard icon="file-document-outline" title="Summary"/>
          <ActionCard icon="translate" title="Translate"/>
        </View>

        <View style={styles.actionsRow}>
          <ActionCard icon="calendar-clock" title="Schedule"/>
          <ActionCard icon="history" title="History"/>
          <ActionCard icon="account-circle" title="Profile"/>
        </View>



        

        <LinearGradient
          colors={['#F4FFF2','#FFFFFF']}
          style={styles.aiCard}
        >
          <MaterialCommunityIcons
            name="brain"
            size={42}
            color="#39A935"
          />

          <View style={{marginLeft:15}}>
            <Text style={styles.aiTitle}>
              AI Assistant Active
            </Text>

            <Text style={styles.aiSub}>
              Ready to generate insights & summaries
            </Text>
          </View>

        </LinearGradient>

      </ScrollView>



      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons name="video-plus" size={28} color="#fff"/>
      </TouchableOpacity>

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
  justifyContent:'space-between',
  alignItems:'center',
  marginBottom:25
},

smallText:{
  color:'#777',
  fontSize:14
},

logo:{
  fontSize:32,
  fontWeight:'bold',
  color:'#111'
},

profile:{
  height:50,
  width:50,
  borderRadius:25,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center'
},

hero:{
  borderRadius:40,
  padding:28,
  shadowColor:'#39A935',
  shadowOpacity:0.35,
  shadowRadius:15,
  elevation:10
},

heroTitle:{
  color:'#fff',
  fontSize:26,
  fontWeight:'bold'
},

heroSub:{
  color:'#E8FFE6',
  marginTop:6,
  fontSize:14
},

heroBtnRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginTop:22
},

createBtn:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'#fff',
  paddingVertical:14,
  paddingHorizontal:20,
  borderRadius:16
},

createText:{
  marginLeft:8,
  fontWeight:'bold',
  color:'#39A935'
},

joinBtn:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'rgba(255,255,255,0.25)',
  paddingVertical:14,
  paddingHorizontal:26,
  borderRadius:16
},

joinText:{
  marginLeft:8,
  fontWeight:'bold',
  color:'#fff'
},


statsContainer:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginTop:-35,
  marginBottom:20
},

statCard:{
  width:'31%',
  backgroundColor:'#fff',
  padding:16,
  borderRadius:20,
  alignItems:'center',

  shadowColor:'#000',
  shadowOpacity:0.06,
  shadowRadius:10,
  elevation:5
},

statNumber:{
  fontWeight:'bold',
  fontSize:20
},

statLabel:{
  color:'#777',
  fontSize:12
},


section:{
  fontSize:22,
  fontWeight:'bold',
  marginBottom:16
},

actionsRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginBottom:20
},

actionCard:{
  width:'30%',
  alignItems:'center'
},

iconWrap:{
  height:65,
  width:65,
  borderRadius:20,
  justifyContent:'center',
  alignItems:'center',
  elevation:4
},

actionText:{
  marginTop:8,
  fontWeight:'600'
},


aiCard:{
  flexDirection:'row',
  alignItems:'center',
  padding:22,
  borderRadius:26,
  marginTop:10,
  marginBottom:120
},

aiTitle:{
  fontWeight:'bold',
  fontSize:17
},

aiSub:{
  color:'#666'
},


fab:{
  position:'absolute',
  bottom:25,
  right:20,
  width:75,
  height:75,
  borderRadius:40,
  backgroundColor:'#39A935',
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.5,
  shadowRadius:12,
  elevation:10
}

});*/


/*import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({navigation}) {

  const ActionCard = ({icon, title}) => (
    <TouchableOpacity style={styles.actionCard}>
      <LinearGradient
        colors={['#F7FFF6','#FFFFFF']}
        style={styles.iconWrap}
      >
        <MaterialCommunityIcons name={icon} size={26} color="#39A935"/>
      </LinearGradient>

      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );

  const StatCard = ({number, label}) => (
    <View style={styles.statCard}>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{flex:1}}>
      
      
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

      
        <View style={styles.header}>
          <Text style={styles.logo}>ConvoBridge</Text>

          <TouchableOpacity style={styles.profile}>
            <MaterialCommunityIcons name="account" size={26} color="#39A935"/>
          </TouchableOpacity>
        </View>


        
        <LinearGradient
          colors={['#39A935','#2E8B2B']}
          style={styles.hero}
        >

          <Text style={styles.heroTitle}>
            Smart Meeting Hub
          </Text>

          <Text style={styles.heroSub}>
            AI summaries • Live translation • Smart captions
          </Text>


        
          <View style={styles.heroBtnRow}>

            <TouchableOpacity
              style={styles.createBtn}
              onPress={() => navigation.navigate('CreateJoinMeeting')}
            >
              <MaterialCommunityIcons 
                name="video-plus" 
                size={20} 
                color="#39A935"
              />

              <Text style={styles.createText}>
                Create Meeting
              </Text>
            </TouchableOpacity>


            <TouchableOpacity style={styles.joinBtn}>
              <MaterialCommunityIcons name="account-multiple-plus" size={20} color="#fff"/>
              <Text style={styles.joinText}>Join</Text>
            </TouchableOpacity>

          </View>

        </LinearGradient>


    
        <View style={styles.statsContainer}>
          <StatCard number="32" label="Meetings"/>
          <StatCard number="21h" label="Time Saved"/>
          <StatCard number="98%" label="Accuracy"/>
        </View>


        
        <Text style={styles.section}>
          Quick Actions
        </Text>

        <View style={styles.actionsRow}>
          <ActionCard icon="robot-outline" title="AI Chat"/>
          <ActionCard icon="file-document-outline" title="Summary"/>
          <ActionCard icon="translate" title="Translate"/>
        </View>

        <View style={styles.actionsRow}>
          <ActionCard icon="calendar-clock" title="Schedule"/>
          <ActionCard icon="history" title="History"/>
          <ActionCard icon="account-circle" title="Profile"/>
        </View>


        
        <LinearGradient
          colors={['#F4FFF2','#FFFFFF']}
          style={styles.aiCard}
        >
          <MaterialCommunityIcons
            name="brain"
            size={42}
            color="#39A935"
          />

          <View style={{marginLeft:15}}>
            <Text style={styles.aiTitle}>
              AI Assistant Active
            </Text>

            <Text style={styles.aiSub}>
              Ready to generate insights & summaries
            </Text>
          </View>

        </LinearGradient>

      </ScrollView>


    
      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons name="video-plus" size={28} color="#fff"/>
      </TouchableOpacity>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

container:{
  padding: width * 0.05,
  backgroundColor:'#FFFFFF'
},

header:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center',
  marginBottom:25
},

logo:{
  fontSize: width * 0.07,
  fontWeight:'bold',
  color:'#111'
},

profile:{
  height: width * 0.12,
  width: width * 0.12,
  borderRadius:50,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center'
},




hero:{
  width:'100%',
  minHeight: height * 0.24,
  borderRadius: width * 0.08,
  padding: width * 0.06,
  marginBottom:15, // ✅ spacing added

  shadowColor:'#39A935',
  shadowOpacity:0.35,
  shadowRadius:15,
  elevation:10
},

heroTitle:{
  color:'#fff',
  fontSize: width * 0.06,
  fontWeight:'bold'
},

heroSub:{
  color:'#E8FFE6',
  marginTop:6,
  fontSize: width * 0.035
},

heroBtnRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginTop:22
},

createBtn:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'#fff',
  paddingVertical:14,
  paddingHorizontal:20,
  borderRadius:16
},

createText:{
  marginLeft:8,
  fontWeight:'bold',
  color:'#39A935'
},

joinBtn:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'rgba(255,255,255,0.25)',
  paddingVertical:14,
  paddingHorizontal:26,
  borderRadius:16
},

joinText:{
  marginLeft:8,
  fontWeight:'bold',
  color:'#fff'
},




statsContainer:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginTop:5,   // ✅ negative margin removed
  marginBottom:20
},

statCard:{
  width:'31%',
  backgroundColor:'#fff',
  padding:16,
  borderRadius:20,
  alignItems:'center',

  shadowColor:'#000',
  shadowOpacity:0.06,
  shadowRadius:10,
  elevation:5
},

statNumber:{
  fontWeight:'bold',
  fontSize:20
},

statLabel:{
  color:'#777',
  fontSize:12
},


section:{
  fontSize:22,
  fontWeight:'bold',
  marginBottom:16
},

actionsRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginBottom:20
},

actionCard:{
  width:'30%',
  alignItems:'center'
},

iconWrap:{
  height:65,
  width:65,
  borderRadius:20,
  justifyContent:'center',
  alignItems:'center',
  elevation:4
},

actionText:{
  marginTop:8,
  fontWeight:'600'
},


aiCard:{
  flexDirection:'row',
  alignItems:'center',
  padding:22,
  borderRadius:26,
  marginTop:10,
  marginBottom:120
},

aiTitle:{
  fontWeight:'bold',
  fontSize:17
},

aiSub:{
  color:'#666'
},

fab:{
  position:'absolute',
  bottom:25,
  right:20,
  width:75,
  height:75,
  borderRadius:40,
  backgroundColor:'#39A935',
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.5,
  shadowRadius:12,
  elevation:10
}

});*/

/*import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {

  const ActionCard = ({ icon, title, screen }) => (
    <TouchableOpacity
      style={styles.actionCard}
      onPress={() => screen && navigation.navigate(screen)}
    >
      <LinearGradient
        colors={['#F7FFF6','#FFFFFF']}
        style={styles.iconWrap}
      >
        <MaterialCommunityIcons name={icon} size={26} color="#39A935"/>
      </LinearGradient>

      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );

  const StatCard = ({ number, label }) => (
    <View style={styles.statCard}>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex:1 }}>
      
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

    
        <View style={styles.header}>
          <Text style={styles.logo}>ConvoBridge</Text>

          <TouchableOpacity style={styles.profile}>
            <MaterialCommunityIcons name="account" size={26} color="#39A935"/>
          </TouchableOpacity>
        </View>


        
        <LinearGradient
          colors={['#39A935','#2E8B2B']}
          style={styles.hero}
        >

          <Text style={styles.heroTitle}>
            Smart Meeting Hub
          </Text>

          <Text style={styles.heroSub}>
            AI summaries • Live translation • Smart captions
          </Text>


          <View style={styles.heroBtnRow}>

            <TouchableOpacity
              style={styles.createBtn}
              onPress={() => navigation.navigate('CreateJoinMeeting')}
            >
              <MaterialCommunityIcons 
                name="video-plus" 
                size={20} 
                color="#39A935"
              />
              <Text style={styles.createText}>
                Create Meeting
              </Text>
            </TouchableOpacity>


            <TouchableOpacity
              style={styles.joinBtn}
              onPress={() => navigation.navigate('CreateJoinMeeting')}
            >
              <MaterialCommunityIcons name="account-multiple-plus" size={20} color="#fff"/>
              <Text style={styles.joinText}>Join</Text>
            </TouchableOpacity>

          </View>

        </LinearGradient>


    
        <View style={styles.statsContainer}>
          <StatCard number="32" label="Meetings"/>
          <StatCard number="21h" label="Time Saved"/>
          <StatCard number="98%" label="Accuracy"/>
        </View>


    
        <Text style={styles.section}>
          Quick Actions
        </Text>

        <View style={styles.actionsRow}>
      
          <ActionCard
            icon="robot-outline"
            title="AI Chat"
            screen="Chatbot"
          />

          <ActionCard
            icon="file-document-outline"
            title="Summary"
            screen="Summary"
          />

          <ActionCard
            icon="translate"
            title="Translate"
          />
        </View>

        <View style={styles.actionsRow}>
          <ActionCard icon="calendar-clock" title="Schedule"/>
          <ActionCard icon="history" title="History"/>
          <ActionCard icon="account-circle" title="Profile"/>
        </View>


        
        <LinearGradient
          colors={['#F4FFF2','#FFFFFF']}
          style={styles.aiCard}
        >
          <MaterialCommunityIcons
            name="brain"
            size={42}
            color="#39A935"
          />

          <View style={{ marginLeft:15 }}>
            <Text style={styles.aiTitle}>
              AI Assistant Active
            </Text>

            <Text style={styles.aiSub}>
              Ready to generate insights & summaries
            </Text>
          </View>

        </LinearGradient>

      </ScrollView>


      
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateJoinMeeting')}
      >
        <MaterialCommunityIcons name="video-plus" size={28} color="#fff"/>
      </TouchableOpacity>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

container:{
  padding: width * 0.05,
  backgroundColor:'#FFFFFF'
},

header:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center',
  marginBottom:25
},

logo:{
  fontSize: width * 0.07,
  fontWeight:'bold',
  color:'#111'
},

profile:{
  height: width * 0.12,
  width: width * 0.12,
  borderRadius:50,
  backgroundColor:'#F3FFF0',
  justifyContent:'center',
  alignItems:'center'
},



hero:{
  width:'100%',
  minHeight: height * 0.24,
  borderRadius: width * 0.08,
  padding: width * 0.06,
  marginBottom:15,

  shadowColor:'#39A935',
  shadowOpacity:0.35,
  shadowRadius:15,
  elevation:10
},

heroTitle:{
  color:'#fff',
  fontSize: width * 0.06,
  fontWeight:'bold'
},

heroSub:{
  color:'#E8FFE6',
  marginTop:6,
  fontSize: width * 0.035
},

heroBtnRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginTop:22
},

createBtn:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'#fff',
  paddingVertical:14,
  paddingHorizontal:20,
  borderRadius:16
},

createText:{
  marginLeft:8,
  fontWeight:'bold',
  color:'#39A935'
},

joinBtn:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'rgba(255,255,255,0.25)',
  paddingVertical:14,
  paddingHorizontal:26,
  borderRadius:16
},

joinText:{
  marginLeft:8,
  fontWeight:'bold',
  color:'#fff'
},



statsContainer:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginTop:5,
  marginBottom:20
},

statCard:{
  width:'31%',
  backgroundColor:'#fff',
  padding:16,
  borderRadius:20,
  alignItems:'center',

  shadowColor:'#000',
  shadowOpacity:0.06,
  shadowRadius:10,
  elevation:5
},

statNumber:{
  fontWeight:'bold',
  fontSize:20
},

statLabel:{
  color:'#777',
  fontSize:12
},



section:{
  fontSize:22,
  fontWeight:'bold',
  marginBottom:16
},

actionsRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginBottom:20
},

actionCard:{
  width:'30%',
  alignItems:'center'
},

iconWrap:{
  height:65,
  width:65,
  borderRadius:20,
  justifyContent:'center',
  alignItems:'center',
  elevation:4
},

actionText:{
  marginTop:8,
  fontWeight:'600'
},



aiCard:{
  flexDirection:'row',
  alignItems:'center',
  padding:22,
  borderRadius:26,
  marginTop:10,
  marginBottom:120
},

aiTitle:{
  fontWeight:'bold',
  fontSize:17
},

aiSub:{
  color:'#666'
},



fab:{
  position:'absolute',
  bottom:25,
  right:20,
  width:75,
  height:75,
  borderRadius:40,
  backgroundColor:'#39A935',
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.5,
  shadowRadius:12,
  elevation:10
}

});*/

/*import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {

  const ActionCard = ({ icon, title, screen }) => (
    <TouchableOpacity
      style={styles.actionCard}
      onPress={() => screen && navigation.navigate(screen)}
    >
      <LinearGradient
        colors={['#F7FFF6', '#FFFFFF']}
        style={styles.iconWrap}
      >
        <MaterialCommunityIcons name={icon} size={26} color="#39A935" />
      </LinearGradient>

      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );

  const StatCard = ({ number, label }) => (
    <View style={styles.statCard}>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

      
        <View style={styles.header}>
          <Text style={styles.logo}>ConvoBridge</Text>

          <TouchableOpacity style={styles.profile}>
            <MaterialCommunityIcons name="account" size={26} color="#39A935" />
          </TouchableOpacity>
        </View>


      
        <LinearGradient
          colors={['#39A935', '#2E8B2B']}
          style={styles.hero}
        >

          <Text style={styles.heroTitle}>
            Smart Meeting Hub
          </Text>

          <Text style={styles.heroSub}>
            AI summaries • Live translation • Smart captions
          </Text>


        
          <View style={styles.heroBtnRow}>

            
            <TouchableOpacity
              style={styles.createBtn}
              onPress={() => navigation.navigate('MeetingScreen')}
            >
              <MaterialCommunityIcons
                name="video-plus"
                size={20}
                color="#39A935"
              />

              <Text style={styles.createText}>
                Create Meeting
              </Text>
            </TouchableOpacity>


        
            <TouchableOpacity
              style={styles.joinBtn}
              onPress={() => navigation.navigate('CreateJoinMeeting')}
            >
              <MaterialCommunityIcons
                name="account-multiple-plus"
                size={20}
                color="#fff"
              />

              <Text style={styles.joinText}>
                Join
              </Text>
            </TouchableOpacity>

          </View>

        </LinearGradient>


    
        <View style={styles.statsContainer}>
          <StatCard number="32" label="Meetings" />
          <StatCard number="21h" label="Time Saved" />
          <StatCard number="98%" label="Accuracy" />
        </View>


      
        <Text style={styles.section}>
          Quick Actions
        </Text>

        <View style={styles.actionsRow}>

          <ActionCard
            icon="robot-outline"
            title="AI Chat"
            screen="Chatbot"
          />

          <ActionCard
            icon="file-document-outline"
            title="Summary"
            screen="Summary"
          />

          <ActionCard
            icon="translate"
            title="Translate"
            screen="Translate"
          />

        </View>

        <View style={styles.actionsRow}>
          <ActionCard icon="calendar-clock" title="Schedule" />
          

          <ActionCard
  icon="history"
  title="History"
  screen="History"
 
/>
          <ActionCard icon="account-circle"
           title="Profile"
           screen="Profile"
            

           />
        </View>


        
        <LinearGradient
          colors={['#F4FFF2', '#FFFFFF']}
          style={styles.aiCard}
        >
          <MaterialCommunityIcons
            name="brain"
            size={42}
            color="#39A935"
          />

          <View style={{ marginLeft: 15 }}>
            <Text style={styles.aiTitle}>
              AI Assistant Active
            </Text>

            <Text style={styles.aiSub}>
              Ready to generate insights & summaries
            </Text>
          </View>

        </LinearGradient>

      </ScrollView>


  
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateJoinMeeting')}
      >
        <MaterialCommunityIcons name="video-plus" size={28} color="#fff" />
      </TouchableOpacity>





    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

  container: {
    padding: width * 0.05,
    backgroundColor: '#FFFFFF'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25
  },

  logo: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
    color: '#111'
  },

  profile: {
    height: width * 0.12,
    width: width * 0.12,
    borderRadius: 50,
    backgroundColor: '#F3FFF0',
    justifyContent: 'center',
    alignItems: 'center'
  },



  hero: {
    width: '100%',
    minHeight: height * 0.24,
    borderRadius: width * 0.08,
    padding: width * 0.06,
    marginBottom: 15,

    shadowColor: '#39A935',
    shadowOpacity: 0.35,
    shadowRadius: 15,
    elevation: 10
  },

  heroTitle: {
    color: '#fff',
    fontSize: width * 0.06,
    fontWeight: 'bold'
  },

  heroSub: {
    color: '#E8FFE6',
    marginTop: 6,
    fontSize: width * 0.035
  },

  heroBtnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22
  },

  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16
  },

  createText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: '#39A935'
  },

  joinBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 16
  },

  joinText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: '#fff'
  },



  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 20
  },

  statCard: {
    width: '31%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 5
  },

  statNumber: {
    fontWeight: 'bold',
    fontSize: 20
  },

  statLabel: {
    color: '#777',
    fontSize: 12
  },



  section: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16
  },

  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },

  actionCard: {
    width: '30%',
    alignItems: 'center'
  },

  iconWrap: {
    height: 65,
    width: 65,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4
  },

  actionText: {
    marginTop: 8,
    fontWeight: '600'
  },



  aiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 22,
    borderRadius: 26,
    marginTop: 10,
    marginBottom: 120
  },

  aiTitle: {
    fontWeight: 'bold',
    fontSize: 17
  },

  aiSub: {
    color: '#666'
  },



  fab: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: '#39A935',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#39A935',
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10
  }

});*/


/*import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// 🔥 FIREBASE IMPORTS
import { auth, db } from '../config/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {

  // 🔥 CREATE MEETING FUNCTION
  const createMeeting = async () => {
    try {
      const uid = auth.currentUser.uid;

      // 🔹 random meeting ID
      const meetingId = Math.random().toString(36).substring(2, 8);

      // 🔹 create meeting document
      await setDoc(doc(db, 'meetings', meetingId), {
        hostId: uid,
        createdAt: serverTimestamp()
      });

      // 🔹 add host as participant
      await setDoc(doc(db, 'meetings', meetingId, 'participants', uid), {
        name: "Host User",
        language: "English"
      });

      // 🔹 go to meeting screen
      navigation.navigate('MeetingScreen', { meetingId });

    } catch (error) {
      console.log("Create Meeting Error:", error);
    }
  };

  const ActionCard = ({ icon, title, screen }) => (
    <TouchableOpacity
      style={styles.actionCard}
      onPress={() => screen && navigation.navigate(screen)}
    >
      <LinearGradient
        colors={['#F7FFF6', '#FFFFFF']}
        style={styles.iconWrap}
      >
        <MaterialCommunityIcons name={icon} size={26} color="#39A935" />
      </LinearGradient>

      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );

  const StatCard = ({ number, label }) => (
    <View style={styles.statCard}>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

      
        <View style={styles.header}>
          <Text style={styles.logo}>ConvoBridge</Text>

          <TouchableOpacity style={styles.profile}>
            <MaterialCommunityIcons name="account" size={26} color="#39A935" />
          </TouchableOpacity>
        </View>

      
        <LinearGradient
          colors={['#39A935', '#2E8B2B']}
          style={styles.hero}
        >
          <Text style={styles.heroTitle}>
            Smart Meeting Hub
          </Text>

          <Text style={styles.heroSub}>
            AI summaries • Live translation • Smart captions
          </Text>

          <View style={styles.heroBtnRow}>

      
            <TouchableOpacity
              style={styles.createBtn}
              onPress={createMeeting}
            >
              <MaterialCommunityIcons
                name="video-plus"
                size={20}
                color="#39A935"
              />
              <Text style={styles.createText}>
                Create Meeting
              </Text>
            </TouchableOpacity>

            
            <TouchableOpacity
              style={styles.joinBtn}
              onPress={() => navigation.navigate('CreateJoinMeeting')}
            >
              <MaterialCommunityIcons
                name="account-multiple-plus"
                size={20}
                color="#fff"
              />
              <Text style={styles.joinText}>
                Join
              </Text>
            </TouchableOpacity>

          </View>

        </LinearGradient>

    
        <View style={styles.statsContainer}>
          <StatCard number="32" label="Meetings" />
          <StatCard number="21h" label="Time Saved" />
          <StatCard number="98%" label="Accuracy" />
        </View>

        
        <Text style={styles.section}>
          Quick Actions
        </Text>

        <View style={styles.actionsRow}>
          <ActionCard icon="robot-outline" title="AI Chat" screen="Chatbot" />
          <ActionCard icon="file-document-outline" title="Summary" screen="Summary" />
          <ActionCard icon="translate" title="Translate" screen="Translate" />
        </View>

        <View style={styles.actionsRow}>
          <ActionCard icon="calendar-clock" title="Schedule" />
          <ActionCard icon="history" title="History" screen="History" />
          <ActionCard icon="account-circle" title="Profile" screen="Profile" />
        </View>

    
        <LinearGradient
          colors={['#F4FFF2', '#FFFFFF']}
          style={styles.aiCard}
        >
          <MaterialCommunityIcons
            name="brain"
            size={42}
            color="#39A935"
          />

          <View style={{ marginLeft: 15 }}>
            <Text style={styles.aiTitle}>
              AI Assistant Active
            </Text>
            <Text style={styles.aiSub}>
              Ready to generate insights & summaries
            </Text>
          </View>

        </LinearGradient>

      </ScrollView>

  
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateJoinMeeting')}
      >
        <MaterialCommunityIcons name="video-plus" size={28} color="#fff" />
      </TouchableOpacity>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({

  container: {
    padding: width * 0.05,
    backgroundColor: '#FFFFFF'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25
  },

  logo: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
    color: '#111'
  },

  profile: {
    height: width * 0.12,
    width: width * 0.12,
    borderRadius: 50,
    backgroundColor: '#F3FFF0',
    justifyContent: 'center',
    alignItems: 'center'
  },



  hero: {
    width: '100%',
    minHeight: height * 0.24,
    borderRadius: width * 0.08,
    padding: width * 0.06,
    marginBottom: 15,

    shadowColor: '#39A935',
    shadowOpacity: 0.35,
    shadowRadius: 15,
    elevation: 10
  },

  heroTitle: {
    color: '#fff',
    fontSize: width * 0.06,
    fontWeight: 'bold'
  },

  heroSub: {
    color: '#E8FFE6',
    marginTop: 6,
    fontSize: width * 0.035
  },

  heroBtnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22
  },

  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16
  },

  createText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: '#39A935'
  },

  joinBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 16
  },

  joinText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: '#fff'
  },



  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 20
  },

  statCard: {
    width: '31%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 5
  },

  statNumber: {
    fontWeight: 'bold',
    fontSize: 20
  },

  statLabel: {
    color: '#777',
    fontSize: 12
  },



  section: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16
  },

  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },

  actionCard: {
    width: '30%',
    alignItems: 'center'
  },

  iconWrap: {
    height: 65,
    width: 65,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4
  },

  actionText: {
    marginTop: 8,
    fontWeight: '600'
  },



  aiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 22,
    borderRadius: 26,
    marginTop: 10,
    marginBottom: 120
  },

  aiTitle: {
    fontWeight: 'bold',
    fontSize: 17
  },

  aiSub: {
    color: '#666'
  },



  fab: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: '#39A935',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#39A935',
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10
  }

});*/


import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// 🔥 FIREBASE IMPORTS
import { auth, db } from '../config/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {

  // 🔥 CREATE MEETING FUNCTION
  const createMeeting = async () => {
  try {
    const uid = auth.currentUser.uid;

    //const meetingId = Math.random().toString(36).substring(2, 8);

    const generateMeetingId = () => {
  return Math.floor(100 + Math.random() * 900) + "-" +
         Math.floor(100 + Math.random() * 900) + "-" +
         Math.floor(100 + Math.random() * 900);
};

const meetingId = generateMeetingId();

    // create meeting
    await setDoc(doc(db, 'meetings', meetingId), {
      hostId: uid,
      createdAt: serverTimestamp()
    });

    // add host in participants
    await setDoc(doc(db, 'meetings', meetingId, 'participants', uid), {
      uid: uid,
      name: "Host User",
      language: "English",
      role: "host",
      isMuted: false,
      joinedAt: serverTimestamp()
    });

    navigation.navigate('MeetingScreen', { meetingId });

  } catch (error) {
    console.log("Create Meeting Error:", error);
  }
};
  const ActionCard = ({ icon, title, screen }) => (
    <TouchableOpacity
      style={styles.actionCard}
      onPress={() => screen && navigation.navigate(screen)}
    >
      <LinearGradient
        colors={['#F7FFF6', '#FFFFFF']}
        style={styles.iconWrap}
      >
        <MaterialCommunityIcons name={icon} size={26} color="#39A935" />
      </LinearGradient>

      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );

  const StatCard = ({ number, label }) => (
    <View style={styles.statCard}>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.logo}>ConvoBridge</Text>

          <TouchableOpacity style={styles.profile}>
            <MaterialCommunityIcons name="account" size={26} color="#39A935" />
          </TouchableOpacity>
        </View>

        {/* HERO SECTION */}
        <LinearGradient
          colors={['#39A935', '#2E8B2B']}
          style={styles.hero}
        >
          <Text style={styles.heroTitle}>
            Smart Meeting Hub
          </Text>

          <Text style={styles.heroSub}>
            AI summaries • Live translation • Smart captions
          </Text>

          <View style={styles.heroBtnRow}>

            {/* 🔥 CREATE MEETING BUTTON */}
            <TouchableOpacity
              style={styles.createBtn}
              onPress={createMeeting}
            >
              <MaterialCommunityIcons
                name="video-plus"
                size={20}
                color="#39A935"
              />
              <Text style={styles.createText}>
                Create Meeting
              </Text>
            </TouchableOpacity>

            {/* JOIN BUTTON */}
            <TouchableOpacity
              style={styles.joinBtn}
              onPress={() => navigation.navigate('CreateJoinMeeting')}
            >
              <MaterialCommunityIcons
                name="account-multiple-plus"
                size={20}
                color="#fff"
              />
              <Text style={styles.joinText}>
                Join
              </Text>
            </TouchableOpacity>

          </View>

        </LinearGradient>

        {/* STATS */}
        <View style={styles.statsContainer}>
          <StatCard number="32" label="Meetings" />
          <StatCard number="21h" label="Time Saved" />
          <StatCard number="98%" label="Accuracy" />
        </View>

        {/* QUICK ACTIONS */}
        <Text style={styles.section}>
          Quick Actions
        </Text>

        <View style={styles.actionsRow}>
          <ActionCard icon="robot-outline" title="AI Chat" screen="Chatbot" />
          <ActionCard icon="file-document-outline" title="Summary" screen="Summary" />
          <ActionCard icon="translate" title="Translate" screen="Translate" />
        </View>

        <View style={styles.actionsRow}>
          <ActionCard icon="calendar-clock" title="Schedule" />
          <ActionCard icon="history" title="History" screen="History" />
          <ActionCard icon="account-circle" title="Profile" screen="Profile" />
        </View>

        {/* AI CARD */}
        <LinearGradient
          colors={['#F4FFF2', '#FFFFFF']}
          style={styles.aiCard}
        >
          <MaterialCommunityIcons
            name="brain"
            size={42}
            color="#39A935"
          />

          <View style={{ marginLeft: 15 }}>
            <Text style={styles.aiTitle}>
              AI Assistant Active
            </Text>
            <Text style={styles.aiSub}>
              Ready to generate insights & summaries
            </Text>
          </View>

        </LinearGradient>

      </ScrollView>

      {/* FLOAT BUTTON */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateJoinMeeting')}
      >
        <MaterialCommunityIcons name="video-plus" size={28} color="#fff" />
      </TouchableOpacity>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({

  container: {
    padding: width * 0.05,
    backgroundColor: '#FFFFFF'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25
  },

  logo: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
    color: '#111'
  },

  profile: {
    height: width * 0.12,
    width: width * 0.12,
    borderRadius: 50,
    backgroundColor: '#F3FFF0',
    justifyContent: 'center',
    alignItems: 'center'
  },



  hero: {
    width: '100%',
    minHeight: height * 0.24,
    borderRadius: width * 0.08,
    padding: width * 0.06,
    marginBottom: 15,

    shadowColor: '#39A935',
    shadowOpacity: 0.35,
    shadowRadius: 15,
    elevation: 10
  },

  heroTitle: {
    color: '#fff',
    fontSize: width * 0.06,
    fontWeight: 'bold'
  },

  heroSub: {
    color: '#E8FFE6',
    marginTop: 6,
    fontSize: width * 0.035
  },

  heroBtnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22
  },

  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16
  },

  createText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: '#39A935'
  },

  joinBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 16
  },

  joinText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: '#fff'
  },



  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 20
  },

  statCard: {
    width: '31%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 5
  },

  statNumber: {
    fontWeight: 'bold',
    fontSize: 20
  },

  statLabel: {
    color: '#777',
    fontSize: 12
  },



  section: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16
  },

  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },

  actionCard: {
    width: '30%',
    alignItems: 'center'
  },

  iconWrap: {
    height: 65,
    width: 65,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4
  },

  actionText: {
    marginTop: 8,
    fontWeight: '600'
  },



  aiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 22,
    borderRadius: 26,
    marginTop: 10,
    marginBottom: 120
  },

  aiTitle: {
    fontWeight: 'bold',
    fontSize: 17
  },

  aiSub: {
    color: '#666'
  },



  fab: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: '#39A935',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#39A935',
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10
  }

});



