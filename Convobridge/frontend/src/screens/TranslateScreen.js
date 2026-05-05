import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
  FlatList,
  ActivityIndicator
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function TranslateScreen({ navigation }) {

  const languages = [
    'English','Urdu','Arabic','Chinese','French',
    'Spanish','German','Hindi','Turkish','Russian'
  ];

  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [loading, setLoading] = useState(false);

  const [sourceLang, setSourceLang] = useState('English');
  const [targetLang, setTargetLang] = useState('Urdu');

  const [modalVisible, setModalVisible] = useState(false);
  const [selectType, setSelectType] = useState('source');

  const handleTranslate = () => {

    if (!inputText) return;

    setLoading(true);

    setTimeout(() => {
      setTranslatedText(
        `(${targetLang}) ${inputText}`
      );
      setLoading(false);
    }, 1000);
  };

  const swapLanguages = () => {
    const temp = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(temp);
  };

  const openModal = (type) => {
    setSelectType(type);
    setModalVisible(true);
  };

  const selectLanguage = (lang) => {

    if (selectType === 'source')
      setSourceLang(lang);
    else
      setTargetLang(lang);

    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <LinearGradient
        colors={['#39A935','#2D8E2A']}
        style={styles.header}
      >

        <TouchableOpacity onPress={()=>navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#fff"/>
        </TouchableOpacity>

        <View style={{alignItems:'center'}}>
          <Text style={styles.headerTitle}>
            AI Translator
          </Text>
          <Text style={styles.headerSub}>
            Real-time multilingual communication
          </Text>
        </View>

        <MaterialCommunityIcons
          name="robot"
          size={26}
          color="#fff"
        />

      </LinearGradient>



      <ScrollView showsVerticalScrollIndicator={false}>

        {/* LANGUAGE PANEL */}
        <View style={styles.langPanel}>

          <TouchableOpacity
            style={styles.langCard}
            onPress={()=>openModal('source')}
          >
            <Text style={styles.langLabel}>FROM</Text>
            <Text style={styles.langText}>{sourceLang}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.swapBtn}
            onPress={swapLanguages}
          >
            <Ionicons name="swap-horizontal" size={24} color="#fff"/>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.langCard}
            onPress={()=>openModal('target')}
          >
            <Text style={styles.langLabel}>TO</Text>
            <Text style={styles.langText}>{targetLang}</Text>
          </TouchableOpacity>

        </View>



        {/* INPUT CARD */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Enter Text
          </Text>

          <TextInput
            placeholder="Type or use voice input..."
            multiline
            value={inputText}
            onChangeText={setInputText}
            style={styles.input}
          />

          <View style={styles.iconRow}>

            <TouchableOpacity style={styles.circleBtn}>
              <MaterialCommunityIcons
                name="microphone"
                size={22}
                color="#39A935"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.circleBtn}
              onPress={()=>{
                setInputText('');
                setTranslatedText('');
              }}
            >
              <MaterialCommunityIcons
                name="close"
                size={22}
                color="#FF3B30"
              />
            </TouchableOpacity>

          </View>

        </View>



        {/* TRANSLATE BUTTON */}
        <TouchableOpacity
          style={styles.translateBtn}
          onPress={handleTranslate}
        >
          {
            loading
            ? <ActivityIndicator color="#fff"/>
            : <>
                <MaterialCommunityIcons
                  name="translate"
                  size={22}
                  color="#fff"
                />
                <Text style={styles.translateText}>
                  Translate
                </Text>
              </>
          }
        </TouchableOpacity>



        {/* RESULT */}
        {
          translatedText !== '' &&
          <View style={styles.card}>

            <View style={styles.resultHeader}>
              <Text style={styles.sectionTitle}>
                Translation Result
              </Text>

              <View style={styles.aiBadge}>
                <Text style={styles.aiText}>
                  AI Generated
                </Text>
              </View>
            </View>

            <Text style={styles.output}>
              {translatedText}
            </Text>

            <View style={styles.iconRow}>

              <TouchableOpacity style={styles.circleBtn}>
                <MaterialCommunityIcons
                  name="content-copy"
                  size={22}
                  color="#39A935"
                />
              </TouchableOpacity>

              <TouchableOpacity style={styles.circleBtn}>
                <MaterialCommunityIcons
                  name="volume-high"
                  size={22}
                  color="#39A935"
                />
              </TouchableOpacity>

            </View>

          </View>
        }


        {/* FOOTER */}
        <Text style={styles.footer}>
          Powered by AI Translation Engine
        </Text>

      </ScrollView>



      {/* LANGUAGE MODAL */}
      <Modal visible={modalVisible} transparent animationType="slide">

        <View style={styles.modalContainer}>

          <View style={styles.modalBox}>

            <Text style={styles.modalTitle}>
              Select Language
            </Text>

            <FlatList
              data={languages}
              keyExtractor={(item)=>item}
              renderItem={({item})=>(
                <TouchableOpacity
                  style={styles.langItem}
                  onPress={()=>selectLanguage(item)}
                >
                  <Text style={styles.langItemText}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />

          </View>

        </View>

      </Modal>

    </SafeAreaView>
  );
}



const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#F4F6FA'
},

header:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center',
  padding:20,
  borderBottomLeftRadius:30,
  borderBottomRightRadius:30,
  elevation:6
},

headerTitle:{
  color:'#fff',
  fontSize:20,
  fontWeight:'bold'
},

headerSub:{
  color:'#E8FFE6',
  fontSize:12
},

langPanel:{
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'space-between',
  margin:20
},

langCard:{
  flex:1,
  backgroundColor:'#fff',
  padding:15,
  borderRadius:16,
  alignItems:'center',
  elevation:3
},

langLabel:{
  fontSize:11,
  color:'#888'
},

langText:{
  fontSize:16,
  fontWeight:'bold',
  color:'#111'
},

swapBtn:{
  backgroundColor:'#39A935',
  padding:12,
  borderRadius:12,
  marginHorizontal:10
},

card:{
  backgroundColor:'#fff',
  marginHorizontal:20,
  marginBottom:20,
  borderRadius:18,
  padding:18,
  elevation:4
},

sectionTitle:{
  fontWeight:'bold',
  marginBottom:10,
  fontSize:15
},

input:{
  minHeight:110,
  textAlignVertical:'top'
},

output:{
  fontSize:16,
  color:'#333',
  lineHeight:22
},

iconRow:{
  flexDirection:'row',
  justifyContent:'flex-end',
  marginTop:12
},

circleBtn:{
  backgroundColor:'#F1F3F6',
  padding:10,
  borderRadius:50,
  marginLeft:10
},

translateBtn:{
  flexDirection:'row',
  backgroundColor:'#39A935',
  marginHorizontal:20,
  padding:18,
  borderRadius:16,
  justifyContent:'center',
  alignItems:'center',
  elevation:6
},

translateText:{
  color:'#fff',
  fontWeight:'bold',
  marginLeft:8,
  fontSize:16
},

resultHeader:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center'
},

aiBadge:{
  backgroundColor:'#E8FFE6',
  paddingHorizontal:10,
  paddingVertical:4,
  borderRadius:10
},

aiText:{
  fontSize:11,
  color:'#39A935',
  fontWeight:'600'
},

footer:{
  textAlign:'center',
  color:'#999',
  marginBottom:20,
  fontSize:12
},

modalContainer:{
  flex:1,
  justifyContent:'flex-end',
  backgroundColor:'rgba(0,0,0,0.4)'
},

modalBox:{
  backgroundColor:'#fff',
  padding:20,
  borderTopLeftRadius:20,
  borderTopRightRadius:20,
  maxHeight:'60%'
},

modalTitle:{
  fontSize:18,
  fontWeight:'bold',
  marginBottom:10
},

langItem:{
  paddingVertical:14,
  borderBottomWidth:0.5,
  borderColor:'#ddd'
},

langItemText:{
  fontSize:16
}

});
