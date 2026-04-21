import React, { useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [search, setSearch] = useState('');

  // ✅ Cross-platform alert function
  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      alert(message); // fallback for browser
    } else {
      Alert.alert(title, message);
    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.header}>☕ Tapioca Twist Coffee</Text>
        <Text style={styles.subHeader}>Fresh Coffee & Milk Tea</Text>
      </View>

      {/* Search Input */}
      <View style={styles.section}>
        <TextInput
          style={styles.input}
          placeholder="Search drinks..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Featured Section */}
      <View style={styles.card}>
        <Text style={styles.title}>🔥 Featured Drink</Text>
        <Text style={styles.featured}>Caramel Latte</Text>
        <Text style={styles.price}>₱120</Text>
      </View>

      {/* Menu Section */}
      <View style={styles.section}>
        <Text style={styles.title}>Menu</Text>

        <View style={styles.menuRow}>
          <View style={styles.menuItem}>
            <Text style={styles.menuText}>Espresso</Text>
          </View>
          <View style={styles.menuItem}>
            <Text style={styles.menuText}>Latte</Text>
          </View>
        </View>

        <View style={styles.menuRow}>
          <View style={styles.menuItem}>
            <Text style={styles.menuText}>Milk Tea</Text>
          </View>
          <View style={styles.menuItem}>
            <Text style={styles.menuText}>Frappé</Text>
          </View>
        </View>
      </View>

      {/* Buttons Section */}
      <View style={styles.buttonContainer}>

        <TouchableOpacity
          style={styles.buttonPrimary}
          onPress={() => showAlert('Order', 'Order feature coming soon!')}
        >
          <Text style={styles.buttonText}>Order Now</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => showAlert('Menu', 'Viewing full menu...')}
        >
          <Text style={styles.buttonText}>View Menu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => showAlert('Contact', 'Contact us feature coming soon!')}
        >
          <Text style={styles.buttonText}>Contact Us</Text>
        </TouchableOpacity>

      </View>

      {/* Contact Section */}
      <View style={styles.card}>
        <Text style={styles.title}>Contact Information</Text>
        <Text style={styles.text}>📍 Surigao City</Text>
        <Text style={styles.text}>📞 0912-345-6789</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d1961e',
    padding: 20,
    marginTop: 40,
  },

  headerContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4b2e2e',
  },

  subHeader: {
    color: '#7a5c5c',
  },

  section: {
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 4,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  featured: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6f4e37',
  },

  price: {
    marginTop: 5,
    fontSize: 16,
  },

  text: {
    marginTop: 3,
    fontSize: 15,
  },

  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  menuItem: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    elevation: 3,
    alignItems: 'center',
  },

  menuText: {
    fontWeight: 'bold',
    color: '#4b2e2e',
  },

  buttonContainer: {
    marginBottom: 20,
  },

  buttonPrimary: {
    backgroundColor: '#6f4e37',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },

  buttonSecondary: {
    backgroundColor: '#a1887f',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});