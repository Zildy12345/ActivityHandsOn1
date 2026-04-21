import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>☕ Tapioca Twist</Text>
      <Text style={styles.subHeader}>Fresh Coffee & Milk Tea</Text>

      {/* Featured Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔥 Featured Drink</Text>
        <Text style={styles.featuredName}>Caramel Latte</Text>
        <Text style={styles.price}>₱120</Text>

        <TouchableOpacity style={styles.orderBtn}>
          <Text style={styles.orderText}>Order Now</Text>
        </TouchableOpacity>
      </View>

      {/* Menu Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Menu</Text>

        <View style={styles.menuGrid}>
          <View style={styles.menuItem}><Text style={styles.menuText}>Espresso</Text></View>
          <View style={styles.menuItem}><Text style={styles.menuText}>Latte</Text></View>
          <View style={styles.menuItem}><Text style={styles.menuText}>Milk Tea</Text></View>
          <View style={styles.menuItem}><Text style={styles.menuText}>Frappé</Text></View>
        </View>
      </View>

      {/* Contact */}
      <View style={styles.contactBox}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text style={styles.contactText}>📍 Surigao City, Boulevard</Text>
        <Text style={styles.contactText}>📞 0912-345-6789</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f3ef',
    padding: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#4b2e2e',
  },

  subHeader: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#7a5c5c',
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 5, // Android shadow
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  featuredName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6f4e37',
  },

  price: {
    fontSize: 18,
    marginVertical: 10,
    color: '#333',
  },

  orderBtn: {
    backgroundColor: '#6f4e37',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  orderText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  section: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  menuItem: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },

  menuText: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#4b2e2e',
  },

  contactBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },

  contactText: {
    fontSize: 14,
    marginTop: 5,
  },
});