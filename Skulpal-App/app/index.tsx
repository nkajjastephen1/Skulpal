import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = () => {
  const router = useRouter();

  const handleGetStarted = () => {
    console.log('Get Started pressed');
    // Navigate to the main app or authentication screen
    router.push('/subjects'); // or '/auth' for authentication
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A5FE7" />
      
      {/* Blue Background Section */}
      <View style={styles.blueSection}>
        {/* Logo/Icon Container */}
        <View style={styles.logoContainer}>
          {/* Circuit Lines */}
          <View style={styles.circuitLines}>
            {/* Horizontal lines */}
            <View style={[styles.line, styles.lineHorizontal1]} />
            <View style={[styles.line, styles.lineHorizontal2]} />
            <View style={[styles.line, styles.lineHorizontal3]} />
            
            {/* Vertical lines */}
            <View style={[styles.line, styles.lineVertical1]} />
            <View style={[styles.line, styles.lineVertical2]} />
            <View style={[styles.line, styles.lineVertical3]} />
            
            {/* Corner lines */}
            <View style={[styles.line, styles.lineCorner1]} />
            <View style={[styles.line, styles.lineCorner2]} />
            <View style={[styles.line, styles.lineCorner3]} />
            <View style={[styles.line, styles.lineCorner4]} />
          </View>
          
          {/* Main Book Icon */}
          <View style={styles.bookContainer}>
            <View style={styles.book}>
              <View style={styles.bookSpine} />
              <View style={styles.bookPages}>
                {/* Text lines on the book */}
                <View style={styles.textLine} />
                <View style={styles.textLine} />
                <View style={styles.textLine} />
                <View style={styles.textLine} />
                <View style={styles.textLine} />
              </View>
            </View>
            
            {/* Small orange accent */}
            <View style={styles.orangeAccent} />
          </View>
        </View>
        
        {/* App Name */}
        <Text style={styles.appName}>SKULPAL</Text>
      </View>
      
      {/* White Bottom Section */}
      <View style={styles.whiteSection}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Welcome to</Text>
          <Text style={styles.skulpalText}>Skulpal</Text>
          
          <TouchableOpacity
            style={styles.getStartedButton}
            onPress={() => router.push("/signup")}
            activeOpacity={0.8}
          >
            <Text style={styles.getStartedButtonText}>GET STARTED</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A5FE7',
  },
  blueSection: {
    flex: 0.65,
    backgroundColor: '#4A5FE7',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  logoContainer: {
    position: 'relative',
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  circuitLines: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  line: {
    position: 'absolute',
    backgroundColor: '#2ECC71',
  },
  lineHorizontal1: {
    width: 40,
    height: 3,
    top: 30,
    left: 20,
  },
  lineHorizontal2: {
    width: 50,
    height: 3,
    top: 80,
    right: 15,
  },
  lineHorizontal3: {
    width: 35,
    height: 3,
    bottom: 40,
    left: 25,
  },
  lineVertical1: {
    width: 3,
    height: 40,
    top: 20,
    right: 30,
  },
  lineVertical2: {
    width: 3,
    height: 35,
    top: 140,
    left: 30,
  },
  lineVertical3: {
    width: 3,
    height: 30,
    bottom: 20,
    right: 40,
  },
  lineCorner1: {
    width: 20,
    height: 3,
    top: 50,
    right: 60,
    transform: [{ rotate: '45deg' }],
  },
  lineCorner2: {
    width: 25,
    height: 3,
    bottom: 60,
    right: 20,
    transform: [{ rotate: '-45deg' }],
  },
  lineCorner3: {
    width: 20,
    height: 3,
    top: 120,
    left: 15,
    transform: [{ rotate: '45deg' }],
  },
  lineCorner4: {
    width: 15,
    height: 3,
    bottom: 80,
    left: 50,
    transform: [{ rotate: '-30deg' }],
  },
  bookContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  book: {
    width: 80,
    height: 100,
    backgroundColor: '#2ECC71',
    borderRadius: 8,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  bookSpine: {
    width: 20,
    height: '100%',
    backgroundColor: '#F39C12',
  },
  bookPages: {
    flex: 1,
    backgroundColor: '#2ECC71',
    paddingLeft: 8,
    paddingTop: 15,
    paddingRight: 5,
  },
  textLine: {
    height: 2,
    backgroundColor: '#FFFFFF',
    marginBottom: 4,
    borderRadius: 1,
  },
  orangeAccent: {
    position: 'absolute',
    width: 25,
    height: 15,
    backgroundColor: '#F39C12',
    borderRadius: 4,
    top: -5,
    right: -10,
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2ECC71',
    letterSpacing: 2,
  },
  whiteSection: {
    flex: 0.35,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 50,
    paddingHorizontal: 30,
  },
  welcomeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  welcomeText: {
    fontSize: 28,
    color: '#2C3E50',
    fontWeight: '400',
    marginBottom: 5,
  },
  skulpalText: {
    fontSize: 36,
    color: '#2C3E50',
    fontWeight: '700',
    marginBottom: 40,
  },
  getStartedButton: {
    backgroundColor: '#F39C12',
    paddingHorizontal: 50,
    paddingVertical: 15,
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#F39C12',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  getStartedButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
});

export default WelcomeScreen;