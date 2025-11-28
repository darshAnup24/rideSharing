import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const VerificationStatusScreen = ({ navigation }) => {
  // Simulated verification status - change to 'pending', 'verified', or 'rejected' to test
  const [verificationStatus, setVerificationStatus] = useState('verified');
  
  const statusData = {
    pending: {
      icon: '⏳',
      title: 'Verification Pending',
      color: '#FFA726',
      bgColor: '#FFF9E6',
      message: 'Your ID is currently being reviewed by our team. This usually takes 24-48 hours. We\'ll notify you once the verification is complete.',
      submittedDate: 'Nov 27, 2025',
    },
    verified: {
      icon: '✓',
      title: 'Verified',
      color: '#4CAF50',
      bgColor: '#E8F5E9',
      message: 'Congratulations! Your account has been successfully verified. You can now enjoy all features of CommuteCircle.',
      verifiedDate: 'Nov 26, 2025',
    },
    rejected: {
      icon: '✕',
      title: 'Verification Rejected',
      color: '#FF5252',
      bgColor: '#FFEBEE',
      message: 'Unfortunately, we couldn\'t verify your ID. Please ensure the document is clear, valid, and matches your profile information.',
      adminNote: 'The uploaded document appears to be blurry and the text is not clearly visible. Please upload a clearer image of your ID.',
      rejectedDate: 'Nov 26, 2025',
    },
  };

  const currentStatus = statusData[verificationStatus];

  const handleUploadAgain = () => {
    navigation.navigate('CommunityVerification');
  };

  const handleContactSupport = () => {
    navigation.navigate('Help');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* Status Icon */}
      <View style={[styles.iconContainer, { backgroundColor: currentStatus.bgColor }]}>
        <View style={[styles.iconCircle, { backgroundColor: currentStatus.color }]}>
          <Text style={styles.iconText}>{currentStatus.icon}</Text>
        </View>
      </View>

      {/* Status Title */}
      <Text style={[styles.statusTitle, { color: currentStatus.color }]}>
        {currentStatus.title}
      </Text>

      {/* Status Card */}
      <View style={styles.card}>
        <View style={[styles.statusBanner, { backgroundColor: currentStatus.bgColor }]}>
          <Text style={[styles.statusBannerText, { color: currentStatus.color }]}>
            Status: {currentStatus.title}
          </Text>
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.messageLabel}>Message</Text>
          <Text style={styles.messageText}>{currentStatus.message}</Text>

          {/* Admin Note (for rejected status) */}
          {verificationStatus === 'rejected' && currentStatus.adminNote && (
            <>
              <Text style={[styles.messageLabel, styles.adminNoteLabel]}>
                Admin Note
              </Text>
              <View style={styles.adminNoteContainer}>
                <Text style={styles.adminNoteText}>{currentStatus.adminNote}</Text>
              </View>
            </>
          )}

          {/* Date Information */}
          <View style={styles.dateContainer}>
            <Text style={styles.dateLabel}>
              {verificationStatus === 'pending' && 'Submitted on:'}
              {verificationStatus === 'verified' && 'Verified on:'}
              {verificationStatus === 'rejected' && 'Reviewed on:'}
            </Text>
            <Text style={styles.dateValue}>
              {verificationStatus === 'pending' && currentStatus.submittedDate}
              {verificationStatus === 'verified' && currentStatus.verifiedDate}
              {verificationStatus === 'rejected' && currentStatus.rejectedDate}
            </Text>
          </View>
        </View>
      </View>

      {/* Information Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>📋 What's Next?</Text>
        
        {verificationStatus === 'pending' && (
          <Text style={styles.infoText}>
            • You'll receive a notification once review is complete{'\n'}
            • You can still use the app with limited features{'\n'}
            • Average review time: 24-48 hours
          </Text>
        )}

        {verificationStatus === 'verified' && (
          <Text style={styles.infoText}>
            • You now have access to all features{'\n'}
            • Your profile shows a verified badge{'\n'}
            • Start offering or finding rides today!
          </Text>
        )}

        {verificationStatus === 'rejected' && (
          <Text style={styles.infoText}>
            • Review the admin note carefully{'\n'}
            • Prepare a clear photo of your valid ID{'\n'}
            • Upload again using the button below
          </Text>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        {verificationStatus === 'rejected' && (
          <TouchableOpacity style={styles.uploadButton} onPress={handleUploadAgain}>
            <Text style={styles.uploadButtonText}>📤 Upload Again</Text>
          </TouchableOpacity>
        )}

        {verificationStatus === 'verified' && (
          <TouchableOpacity 
            style={styles.continueButton} 
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.continueButtonText}>Continue to Home</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.supportButton} onPress={handleContactSupport}>
          <Text style={styles.supportButtonText}>Contact Support</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 40,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  statusTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statusBanner: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  statusBannerText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  cardContent: {
    padding: 20,
  },
  messageLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
    marginBottom: 8,
  },
  messageText: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 22,
    marginBottom: 20,
  },
  adminNoteLabel: {
    marginTop: 12,
  },
  adminNoteContainer: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 3,
    borderLeftColor: '#FF5252',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  adminNoteText: {
    fontSize: 14,
    color: '#D32F2F',
    lineHeight: 20,
  },
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  dateLabel: {
    fontSize: 13,
    color: '#999999',
  },
  dateValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  infoCard: {
    width: '100%',
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#1E6BE8',
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 22,
  },
  actionsContainer: {
    width: '100%',
  },
  uploadButton: {
    width: '100%',
    height: 54,
    backgroundColor: '#1E6BE8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#1E6BE8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  uploadButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  continueButton: {
    width: '100%',
    height: 54,
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  supportButton: {
    width: '100%',
    height: 54,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#1E6BE8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  supportButtonText: {
    color: '#1E6BE8',
    fontSize: 17,
    fontWeight: 'bold',
  },
});

export default VerificationStatusScreen;
