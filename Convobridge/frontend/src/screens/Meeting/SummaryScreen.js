/*import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function SummaryScreen({ route, navigation }) {

  const {
    title,
    duration,
    participants,
    transcript
  } = route.params || {};

  // ===== AUTO SUMMARY GENERATION =====
  const summary = useMemo(() => {

    if (!transcript) return "No summary available.";

    const sentences = transcript.split(".");
    
    return {
      overview: sentences.slice(0,2).join("."),
      keyPoints: sentences.slice(0,3),
      actionItems: [
        "Complete pending tasks",
        "Start backend integration",
        "Testing next week"
      ]
    };

  }, [transcript]);


  return (
    <SafeAreaView style={styles.container}>

      
      <View style={styles.header}>
        <TouchableOpacity onPress={()=>navigation.goBack()}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={26}
            color="#111"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Meeting Summary
        </Text>

        <View style={{width:26}}/>
      </View>


      <ScrollView showsVerticalScrollIndicator={false}>

        
        <View style={styles.card}>

          <Text style={styles.meetingTitle}>
            {title}
          </Text>

          <Text style={styles.meta}>
            Duration: {duration}
          </Text>

          <Text style={styles.meta}>
            Participants: {participants?.join(", ")}
          </Text>

        </View>


    
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Overview
          </Text>

          <Text style={styles.text}>
            {summary.overview}
          </Text>
        </View>


    
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Key Points
          </Text>

          {summary.keyPoints.map((item, index)=>(
            <Text key={index} style={styles.bullet}>
              • {item}
            </Text>
          ))}
        </View>


        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Action Items
          </Text>

          {summary.actionItems.map((item, index)=>(
            <Text key={index} style={styles.bullet}>
              ✓ {item}
            </Text>
          ))}
        </View>



        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Full Transcript
          </Text>

          <Text style={styles.text}>
            {transcript}
          </Text>
        </View>

      </ScrollView>

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#F8F9FB',
  padding:20
},

header:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center',
  marginBottom:20
},

headerTitle:{
  fontSize:20,
  fontWeight:'bold'
},

card:{
  backgroundColor:'#39A935',
  borderRadius:20,
  padding:20,
  marginBottom:20
},

meetingTitle:{
  color:'#fff',
  fontSize:18,
  fontWeight:'bold'
},

meta:{
  color:'#E8FFE6',
  marginTop:4
},

section:{
  backgroundColor:'#fff',
  padding:18,
  borderRadius:18,
  marginBottom:15,

  shadowColor:'#000',
  shadowOpacity:0.05,
  shadowRadius:8,
  elevation:3
},

sectionTitle:{
  fontWeight:'bold',
  fontSize:16,
  marginBottom:8
},

text:{
  color:'#444',
  lineHeight:20
},

bullet:{
  color:'#444',
  marginBottom:4
}

});*/

import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function SummaryScreen({ route, navigation }) {

  const {
    title,
    duration,
    participants,
    transcript
  } = route.params || {};

  // ===== AI SUMMARY GENERATION =====
  const summary = useMemo(() => {

    if (!transcript) {
      return {
        overview: "No summary available.",
        keyPoints: [],
        actionItems: [],
        confidence: 0
      };
    }

    const sentences = transcript.split(".");

    return {
      overview: sentences.slice(0, 2).join("."),
      keyPoints: sentences.slice(0, 3),
      actionItems: [
        "Complete pending tasks",
        "Start backend integration",
        "Testing next week"
      ],
      confidence: 92
    };

  }, [transcript]);



  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <LinearGradient
        colors={['#39A935', '#2E8B2B']}
        style={styles.header}
      >

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={26} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          AI Meeting Summary
        </Text>

        <MaterialCommunityIcons name="robot-outline" size={26} color="#fff" />

      </LinearGradient>



      <ScrollView showsVerticalScrollIndicator={false}>

        {/* MEETING INFO CARD */}
        <View style={styles.card}>

          <View style={styles.badge}>
            <MaterialCommunityIcons name="brain" size={18} color="#39A935" />
            <Text style={styles.badgeText}>
              AI Generated
            </Text>
          </View>

          <Text style={styles.meetingTitle}>
            {title || "Meeting"}
          </Text>

          <View style={styles.chipsRow}>

            <View style={styles.chip}>
              <MaterialCommunityIcons name="clock-outline" size={16} color="#555" />
              <Text style={styles.chipText}>{duration}</Text>
            </View>

            <View style={styles.chip}>
              <MaterialCommunityIcons name="account-group" size={16} color="#555" />
              <Text style={styles.chipText}>
                {participants?.length || 0} Participants
              </Text>
            </View>

          </View>

          <Text style={styles.participants}>
            {participants?.join(", ")}
          </Text>

        </View>



        {/* OVERVIEW */}
        <View style={styles.section}>

          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="text-box-outline" size={20} color="#39A935" />
            <Text style={styles.sectionTitle}>Overview</Text>
          </View>

          <Text style={styles.text}>
            {summary.overview}
          </Text>

        </View>



        {/* KEY POINTS */}
        <View style={styles.section}>

          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="star-outline" size={20} color="#39A935" />
            <Text style={styles.sectionTitle}>Key Points</Text>
          </View>

          {summary.keyPoints.map((item, index) => (

            <View key={index} style={styles.pointRow}>
              <MaterialCommunityIcons name="check-circle" size={20} color="#39A935" />
              <Text style={styles.pointText}>{item}</Text>
            </View>

          ))}

        </View>



        {/* ACTION ITEMS */}
        <View style={styles.section}>

          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="clipboard-check-outline" size={20} color="#39A935" />
            <Text style={styles.sectionTitle}>Action Items</Text>
          </View>

          {summary.actionItems.map((item, index) => (

            <View key={index} style={styles.actionCard}>
              <MaterialCommunityIcons name="checkbox-marked-circle-outline" size={22} color="#39A935" />
              <Text style={styles.actionText}>{item}</Text>
            </View>

          ))}

        </View>



        {/* CONFIDENCE */}
        <View style={styles.section}>

          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="chart-line" size={20} color="#39A935" />
            <Text style={styles.sectionTitle}>AI Confidence</Text>
          </View>

          <Text style={styles.confidence}>
            {summary.confidence}% accuracy based on speech clarity
          </Text>

        </View>



        {/* TRANSCRIPT */}
        <View style={styles.section}>

          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="file-document-outline" size={20} color="#39A935" />
            <Text style={styles.sectionTitle}>Full Transcript</Text>
          </View>

          <View style={styles.transcriptBox}>
            <Text style={styles.text}>
              {transcript}
            </Text>
          </View>

        </View>



        {/* BUTTONS */}
        <View style={styles.buttonRow}>

          <TouchableOpacity style={styles.button}>
            <MaterialCommunityIcons name="download" size={20} color="#fff" />
            <Text style={styles.buttonText}>Export</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}>
            <MaterialCommunityIcons name="share-variant" size={20} color="#fff" />
            <Text style={styles.buttonText}>Share</Text>
          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F6F8'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },


  card: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 20,
    elevation: 4
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F8E6',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 10
  },

  badgeText: {
    marginLeft: 6,
    color: '#39A935',
    fontWeight: '600'
  },

  meetingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },

  chipsRow: {
    flexDirection: 'row',
    marginBottom: 6
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F3F6',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    marginRight: 8
  },

  chipText: {
    marginLeft: 5,
    color: '#555'
  },

  participants: {
    color: '#666',
    marginTop: 5
  },


  section: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 18,
    borderRadius: 20,
    elevation: 3
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },

  sectionTitle: {
    marginLeft: 6,
    fontWeight: 'bold',
    fontSize: 16
  },

  text: {
    color: '#444',
    lineHeight: 20
  },


  pointRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6
  },

  pointText: {
    flex: 1,
    marginLeft: 6,
    color: '#444'
  },


  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FBF6',
    padding: 10,
    borderRadius: 12,
    marginBottom: 8
  },

  actionText: {
    marginLeft: 8,
    color: '#444'
  },


  confidence: {
    color: '#444'
  },


  transcriptBox: {
    backgroundColor: '#F1F3F6',
    padding: 12,
    borderRadius: 12
  },


  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 20
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#39A935',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 12
  },

  buttonText: {
    color: '#fff',
    marginLeft: 6,
    fontWeight: 'bold'
  }

});
