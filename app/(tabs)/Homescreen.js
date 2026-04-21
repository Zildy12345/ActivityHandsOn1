import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>☕ Tapioca Twist Coffee</Text>
      <Text style={styles.subHeader}>Fresh Coffee & Milk Tea</Text>

      {/* Featured Section */}
      <View style={styles.card}>
        <Text style={styles.title}>🔥 Featured Drink</Text>
        <Text style={styles.featured}>Caramel Latte</Text>
        <Text style={styles.price}>₱120</Text>
      </View>

      {/* Menu */}
      <View style={styles.section}>
        <Text style={styles.title}>Menu</Text>

        <View style={styles.menuGrid}>
          <View style={styles.menuItem}><Text style={styles.menuText}>Espresso</Text></View>
          <View style={styles.menuItem}><Text style={styles.menuText}>Latte</Text></View>
          <View style={styles.menuItem}><Text style={styles.menuText}>Milk Tea</Text></View>
          <View style={styles.menuItem}><Text style={styles.menuText}>Frappé</Text></View>
        </View>
      </View>

      {/* Contact */}
      <View style={styles.card}>
        <Text style={styles.title}>Contact Us</Text>
        <Text style={styles.text}>📍 Cagayan de Oro City</Text>
        <Text style={styles.text}>📞 0912-345-6789</Text>
      </View>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => alert('Coming soon!')}
      >
        <Text style={styles.buttonText}>Order Now</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f3ef',
    padding: 20,
    marginTop: 40,
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#4b2e2e',
  },

  subHeader: {
    textAlign: 'center',
    color: '#7a5c5c',
    marginBottom: 20,
  },

  section: {
    marginBottom: 20,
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

  text: {
    fontSize: 15,
    marginTop: 3,
  },

  featured: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6f4e37',
  },

  price: {
    fontSize: 16,
    marginTop: 5,
  },

  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  menuItem: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
    alignItems: 'center',
  },

  menuText: {
    fontWeight: 'bold',
    color: '#4b2e2e',
  },

  button: {
    backgroundColor: '#6f4e37',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});