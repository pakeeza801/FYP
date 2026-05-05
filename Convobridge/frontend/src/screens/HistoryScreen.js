import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  StatusBar
} from 'react-native';

import { MaterialIcons } from '@expo/vector-icons';

export default function HistoryScreen({ navigation }) {

  const historyData = [];

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>

      <View style={styles.cardHeader}>
        <Text style={styles.meetingTitle}>{item.title}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>

      <Text style={styles.summary} numberOfLines={2}>
        {item.summary}
      </Text>

      <View style={styles.cardFooter}>
        <MaterialIcons name="language" size={18} color="#666" />
        <Text style={styles.language}>{item.language}</Text>
      </View>

    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar backgroundColor="#39A935" barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>History</Text>

        <View style={{ width: 24 }} />
      </View>

      {/* CONTENT */}
      {historyData.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialIcons name="history" size={80} color="#ccc" />
          <Text style={styles.emptyTitle}>No History Yet</Text>
          <Text style={styles.emptySubtitle}>
            Your meeting summaries will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={historyData}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ padding: 16 }}
        />
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F6F8'
  },

  header: {
    height: 60,
    backgroundColor: '#39A935',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    elevation: 4
  },

  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    elevation: 3
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },

  meetingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222'
  },

  date: {
    fontSize: 12,
    color: '#888'
  },

  summary: {
    fontSize: 14,
    color: '#555',
    marginVertical: 6
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6
  },

  language: {
    marginLeft: 6,
    fontSize: 13,
    color: '#666'
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#444',
    marginTop: 10
  },

  emptySubtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: 40
  }

});
