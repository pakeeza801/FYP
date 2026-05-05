/*import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ChatbotScreen({ navigation }) {

  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Hello 👋 I am your AI Meeting Assistant. How can I help you today?',
      sender: 'bot'
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const flatListRef = useRef();


  // ===== Dummy AI Response Logic =====
  const generateAIResponse = (userText) => {

    const text = userText.toLowerCase();

    if (text.includes("meeting")) {
      return "You can create or join a meeting from the home screen. I can also generate summaries for you.";
    }

    if (text.includes("summary")) {
      return "Meeting summaries are automatically generated using AI after your meeting ends.";
    }

    if (text.includes("hello") || text.includes("hi")) {
      return "Hello 😊 How can I assist you with your meeting today?";
    }

    return "I understand. Let me know if you need help with meetings, summaries, or app features.";
  };


  // ===== Send Message =====
  const sendMessage = () => {

    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI thinking
    setTimeout(() => {

      const botMessage = {
        id: Date.now().toString(),
        text: generateAIResponse(userMessage.text),
        sender: 'bot'
      };

      setMessages(prev => [...prev, botMessage]);
      setLoading(false);

      flatListRef.current?.scrollToEnd({ animated: true });

    }, 1000);
  };


  // ===== Message Bubble =====
  const renderMessage = ({ item }) => {

    const isUser = item.sender === 'user';

    return (
      <View style={[
        styles.messageRow,
        isUser ? styles.userRow : styles.botRow
      ]}>

        {!isUser && (
          <MaterialCommunityIcons
            name="robot"
            size={28}
            color="#39A935"
            style={{ marginRight: 6 }}
          />
        )}

        <View style={[
          styles.messageBubble,
          isUser ? styles.userBubble : styles.botBubble
        ]}>
          <Text style={styles.messageText}>
            {item.text}
          </Text>
        </View>

      </View>
    );
  };


  return (
    <SafeAreaView style={styles.container}>

      
      <View style={styles.header}>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={26}
            color="#fff"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          AI Assistant
        </Text>

        <View style={{ width: 26 }} />

      </View>



      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >

        
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 15 }}
        />


        
        {loading && (
          <View style={styles.typing}>
            <ActivityIndicator color="#39A935" />
            <Text style={{ marginLeft: 8 }}>
              AI typing...
            </Text>
          </View>
        )}


    
        <View style={styles.inputContainer}>

          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Ask something..."
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.sendBtn}
            onPress={sendMessage}
          >
            <MaterialCommunityIcons
              name="send"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>

        </View>

      </KeyboardAvoidingView>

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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: '#39A935'
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },


  messageRow: {
    flexDirection: 'row',
    marginBottom: 14,
    alignItems: 'flex-end'
  },

  userRow: {
    justifyContent: 'flex-end'
  },

  botRow: {
    justifyContent: 'flex-start'
  },


  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16
  },

  userBubble: {
    backgroundColor: '#39A935',
    borderBottomRightRadius: 4
  },

  botBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    elevation: 2
  },

  messageText: {
    color: '#111'
  },


  typing: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15,
    marginBottom: 10
  },


  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
    alignItems: 'center'
  },

  input: {
    flex: 1,
    backgroundColor: '#F1F3F6',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 45
  },

  sendBtn: {
    backgroundColor: '#39A935',
    marginLeft: 8,
    height: 45,
    width: 45,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center'
  }

});*/

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ChatbotScreen({ navigation }) {

  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Hello 👋 I am your AI Meeting Assistant. How can I help you today?',
      sender: 'bot'
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const flatListRef = useRef();


  // ===== Dummy AI Response Logic =====
  const generateAIResponse = (userText) => {

    const text = userText.toLowerCase();

    if (text.includes("meeting")) {
      return "You can create or join a meeting from the home screen. I can also generate summaries for you.";
    }

    if (text.includes("summary")) {
      return "Meeting summaries are automatically generated using AI after your meeting ends.";
    }

    if (text.includes("hello") || text.includes("hi")) {
      return "Hello 😊 How can I assist you with your meeting today?";
    }

    return "I understand. Let me know if you need help with meetings, summaries, or app features.";
  };


  // ===== Send Message =====
  const sendMessage = () => {

    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI thinking
    setTimeout(() => {

      const botMessage = {
        id: Date.now().toString(),
        text: generateAIResponse(userMessage.text),
        sender: 'bot'
      };

      setMessages(prev => [...prev, botMessage]);
      setLoading(false);

      flatListRef.current?.scrollToEnd({ animated: true });

    }, 1000);
  };


  // ===== Message Bubble =====
  const renderMessage = ({ item }) => {

    const isUser = item.sender === 'user';

    return (
      <View style={[
        styles.messageRow,
        isUser ? styles.userRow : styles.botRow
      ]}>

        {!isUser && (
          <MaterialCommunityIcons
            name="robot"
            size={28}
            color="#39A935"
            style={{ marginRight: 6 }}
          />
        )}

        <View style={[
          styles.messageBubble,
          isUser ? styles.userBubble : styles.botBubble
        ]}>
          <Text style={styles.messageText}>
            {item.text}
          </Text>
        </View>

      </View>
    );
  };


  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={26}
            color="#fff"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          AI Assistant
        </Text>

        <View style={{ width: 26 }} />

      </View>



      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >

        {/* CHAT LIST */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 15 }}
        />


        {/* Typing Indicator */}
        {loading && (
          <View style={styles.typing}>
            <ActivityIndicator color="#39A935" />
            <Text style={{ marginLeft: 8 }}>
              AI typing...
            </Text>
          </View>
        )}


        {/* INPUT AREA */}
        <View style={styles.inputContainer}>

          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Ask something..."
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.sendBtn}
            onPress={sendMessage}
          >
            <MaterialCommunityIcons
              name="send"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>

        </View>

      </KeyboardAvoidingView>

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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: '#39A935'
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },


  messageRow: {
    flexDirection: 'row',
    marginBottom: 14,
    alignItems: 'flex-end'
  },

  userRow: {
    justifyContent: 'flex-end'
  },

  botRow: {
    justifyContent: 'flex-start'
  },


  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16
  },

  userBubble: {
    backgroundColor: '#39A935',
    borderBottomRightRadius: 4
  },

  botBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    elevation: 2
  },

  messageText: {
    color: '#111'
  },


  typing: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15,
    marginBottom: 10
  },


  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
    alignItems: 'center'
  },

  input: {
    flex: 1,
    backgroundColor: '#F1F3F6',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 45
  },

  sendBtn: {
    backgroundColor: '#39A935',
    marginLeft: 8,
    height: 45,
    width: 45,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center'
  }

});
