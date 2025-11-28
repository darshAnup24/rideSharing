import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';

const HelpScreen = ({ navigation }) => {
  const [expandedId, setExpandedId] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'How do I verify my account?',
      answer: 'Go to Profile > Verify ID and upload a valid ID card (Student ID, Employee ID, or Government ID). Our team will review and verify within 24-48 hours.',
    },
    {
      id: 2,
      question: 'How does community-based ride sharing work?',
      answer: 'You can only share rides with people from your verified community (college, workplace, or hostel). This ensures safety and trust within your circle.',
    },
    {
      id: 3,
      question: 'How do I offer a ride?',
      answer: 'Tap "Offer Ride" on the home screen, enter your route details, seats available, and price. You can choose to accept only women passengers or same-community members.',
    },
    {
      id: 4,
      question: 'How do I find a ride?',
      answer: 'Tap "Find Ride" on the home screen, enter your starting point and destination, then browse available rides. You can filter by verified drivers or female-only rides.',
    },
    {
      id: 5,
      question: 'What if a driver cancels my ride?',
      answer: 'You will receive an immediate notification. Any payment will be refunded within 24 hours. We recommend booking backup rides for important trips.',
    },
    {
      id: 6,
      question: 'How is the ride price calculated?',
      answer: 'Drivers set their own prices based on distance, fuel costs, and convenience. We recommend fair pricing that covers expenses without being excessive.',
    },
    {
      id: 7,
      question: 'Can I chat with drivers before booking?',
      answer: 'Yes! Tap on any ride to view details and use the chat feature to communicate with the driver before confirming your booking.',
    },
    {
      id: 8,
      question: 'How do I report inappropriate behavior?',
      answer: 'Tap the three dots on any ride or profile and select "Report User". Our safety team reviews all reports within 24 hours and takes appropriate action.',
    },
    {
      id: 9,
      question: 'What are the safety features?',
      answer: 'We offer community verification, ID verification, live ride tracking, emergency contacts, in-app chat, ratings & reviews, and 24/7 support.',
    },
    {
      id: 10,
      question: 'How do I delete my account?',
      answer: 'Go to Settings > Account > Delete Account. Note that this action is permanent and cannot be undone. All your data will be removed within 30 days.',
    },
  ];

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleContactSupport = () => {
    Alert.alert(
      'Contact Support',
      'Choose how you\'d like to reach us:',
      [
        {
          text: 'Email',
          onPress: () => Linking.openURL('mailto:support@commutecircle.com'),
        },
        {
          text: 'Phone',
          onPress: () => Linking.openURL('tel:+1234567890'),
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerIconWrapper}>
            <Text style={styles.headerIcon}>❓</Text>
          </View>
          <Text style={styles.headerTitle}>How can we help?</Text>
          <Text style={styles.headerSubtitle}>
            Find answers to common questions below
          </Text>
        </View>

        {/* FAQ Section */}
        <View style={styles.faqContainer}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          {faqs.map((faq) => (
            <View key={faq.id} style={styles.faqCard}>
              <TouchableOpacity
                style={styles.faqHeader}
                onPress={() => toggleExpand(faq.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Text
                  style={[
                    styles.faqIcon,
                    expandedId === faq.id && styles.faqIconExpanded,
                  ]}
                >
                  ›
                </Text>
              </TouchableOpacity>
              {expandedId === faq.id && (
                <View style={styles.faqAnswer}>
                  <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Quick Links */}
        <View style={styles.quickLinks}>
          <Text style={styles.sectionTitle}>Quick Links</Text>
          <View style={styles.linksCard}>
            <TouchableOpacity
              style={styles.linkItem}
              onPress={() => navigation.navigate('ReportUser')}
            >
              <Text style={styles.linkIcon}>⚠️</Text>
              <Text style={styles.linkText}>Report an Issue</Text>
              <Text style={styles.linkArrow}>›</Text>
            </TouchableOpacity>
            <View style={styles.linkDivider} />
            <TouchableOpacity
              style={styles.linkItem}
              onPress={() => navigation.navigate('Settings')}
            >
              <Text style={styles.linkIcon}>⚙️</Text>
              <Text style={styles.linkText}>Settings</Text>
              <Text style={styles.linkArrow}>›</Text>
            </TouchableOpacity>
            <View style={styles.linkDivider} />
            <TouchableOpacity
              style={styles.linkItem}
              onPress={() => navigation.navigate('VerificationStatus')}
            >
              <Text style={styles.linkIcon}>✓</Text>
              <Text style={styles.linkText}>Verification Status</Text>
              <Text style={styles.linkArrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Support Info */}
        <View style={styles.supportInfo}>
          <Text style={styles.supportTitle}>Still need help?</Text>
          <Text style={styles.supportText}>
            Our support team is available 24/7 to assist you with any questions or concerns.
          </Text>
        </View>
      </ScrollView>

      {/* Contact Support Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.supportButton}
          onPress={handleContactSupport}
        >
          <Text style={styles.supportButtonIcon}>💬</Text>
          <Text style={styles.supportButtonText}>Contact Support</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  headerIconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerIcon: {
    fontSize: 32,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E6BE8',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
  },
  faqContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E6BE8',
    marginBottom: 16,
  },
  faqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    paddingRight: 12,
  },
  faqIcon: {
    fontSize: 24,
    color: '#999999',
    transform: [{ rotate: '90deg' }],
  },
  faqIconExpanded: {
    transform: [{ rotate: '270deg' }],
    color: '#1E6BE8',
  },
  faqAnswer: {
    backgroundColor: '#F8FAFB',
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  faqAnswerText: {
    fontSize: 15,
    color: '#666666',
    lineHeight: 22,
  },
  quickLinks: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  linksCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  linkIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  linkText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
  },
  linkArrow: {
    fontSize: 24,
    color: '#D0D0D0',
  },
  linkDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginLeft: 48,
  },
  supportInfo: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  supportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  supportText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
  },
  buttonContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 4,
  },
  supportButton: {
    backgroundColor: '#1E6BE8',
    height: 54,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1E6BE8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  supportButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  supportButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});

export default HelpScreen;
