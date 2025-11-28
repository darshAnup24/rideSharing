import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';

const SettingsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => navigation.replace('Login'),
        },
      ]
    );
  };

  const handleAbout = () => {
    Alert.alert(
      'About CommuteCircle',
      'Version 1.0.0\n\nA community-based ride sharing platform connecting people within trusted circles.\n\n© 2025 CommuteCircle',
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        {/* Notifications Toggle */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => setNotifications(!notifications)}
          >
            <View style={styles.settingInfo}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>🔔</Text>
              </View>
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Notifications</Text>
                <Text style={styles.settingDescription}>
                  Receive ride updates and messages
                </Text>
              </View>
            </View>
            <View style={[styles.toggle, notifications && styles.toggleActive]}>
              <View style={[styles.toggleCircle, notifications && styles.toggleCircleActive]} />
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Location Sharing Toggle */}
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => setLocationSharing(!locationSharing)}
          >
            <View style={styles.settingInfo}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>📍</Text>
              </View>
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Location Sharing</Text>
                <Text style={styles.settingDescription}>
                  Share live location during rides
                </Text>
              </View>
            </View>
            <View style={[styles.toggle, locationSharing && styles.toggleActive]}>
              <View style={[styles.toggleCircle, locationSharing && styles.toggleCircleActive]} />
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Dark Mode Toggle */}
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => setDarkMode(!darkMode)}
          >
            <View style={styles.settingInfo}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>🌙</Text>
              </View>
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Dark Mode</Text>
                <Text style={styles.settingDescription}>
                  Use dark theme for the app
                </Text>
              </View>
            </View>
            <View style={[styles.toggle, darkMode && styles.toggleActive]}>
              <View style={[styles.toggleCircle, darkMode && styles.toggleCircleActive]} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Profile')}
          >
            <View style={styles.menuInfo}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>👤</Text>
              </View>
              <Text style={styles.menuLabel}>My Profile</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('VerificationStatus')}
          >
            <View style={styles.menuInfo}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>✓</Text>
              </View>
              <Text style={styles.menuLabel}>Verification Status</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Support Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Help')}
          >
            <View style={styles.menuInfo}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>❓</Text>
              </View>
              <Text style={styles.menuLabel}>Help & Support</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.menuItem} onPress={handleAbout}>
            <View style={styles.menuInfo}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>ℹ️</Text>
              </View>
              <Text style={styles.menuLabel}>About</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('ReportUser')}
          >
            <View style={styles.menuInfo}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>⚠️</Text>
              </View>
              <Text style={styles.menuLabel}>Report an Issue</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Logout Button */}
      <View style={styles.logoutContainer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>🚪 Logout</Text>
        </TouchableOpacity>
      </View>

      {/* App Version */}
      <Text style={styles.versionText}>CommuteCircle v1.0.0</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  settingText: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: '#999999',
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E0E0E0',
    padding: 2,
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: '#1E6BE8',
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleCircleActive: {
    alignSelf: 'flex-end',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginLeft: 68,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  menuInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
  },
  menuArrow: {
    fontSize: 28,
    color: '#D0D0D0',
  },
  logoutContainer: {
    paddingHorizontal: 20,
    marginTop: 32,
    marginBottom: 16,
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    height: 54,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FF5252',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  logoutButtonText: {
    color: '#FF5252',
    fontSize: 17,
    fontWeight: 'bold',
  },
  versionText: {
    textAlign: 'center',
    fontSize: 13,
    color: '#999999',
    marginBottom: 30,
  },
});

export default SettingsScreen;
