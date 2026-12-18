/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  Linking,
  Platform,
  StyleSheet,
  ScrollView,
  View,
  Text,
  StatusBar,
  Pressable,
} from 'react-native';

import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

const resources = [
  ['React Native Basics', 'https://reactnative.dev/docs/getting-started'],
  ['Components and APIs', 'https://reactnative.dev/docs/components-and-apis'],
  ['Debugging', 'https://reactnative.dev/docs/debugging'],
  ['React Native Blog', 'https://reactnative.dev/blog'],
  ['Community', 'https://reactnative.dev/community/overview'],
];

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView>
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={styles.scrollView}>
          <Text accessibilityRole="header" style={styles.header}>
            Welcome to React
          </Text>
          {global.HermesInternal == null ? null : (
            <View style={styles.engine}>
              <Text style={styles.footer}>Engine: Hermes</Text>
            </View>
          )}
          <View style={styles.body}>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Step One</Text>
              <Text style={styles.sectionDescription}>
                Edit <Text style={styles.highlight}>App.js</Text> to change this
                screen and then come back to see your edits.
              </Text>
            </View>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>See Your Changes</Text>
              <Text style={styles.sectionDescription}>
                Press R in Metro to reload the app.
              </Text>
            </View>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Debug</Text>
              <Text style={styles.sectionDescription}>
                Press J in Metro to open React Native DevTools. Open the
                developer menu with{' '}
                {Platform.OS === 'ios' ? 'Cmd + D' : 'Ctrl + M'} in the simulator.
              </Text>
            </View>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Learn More</Text>
              <Text style={styles.sectionDescription}>
                Read the docs to discover what to do next:
              </Text>
            </View>
            {resources.map(([label, url]) => (
            <Pressable
              key={url}
              accessibilityRole="link"
              onPress={() => Linking.openURL(url)}>
              <Text style={styles.link}>{label}</Text>
            </Pressable>
          ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  header: {
    color: '#282c34',
    fontSize: 30,
    fontWeight: '600',
    padding: 40,
    textAlign: 'center',
  },
  link: {
    backgroundColor: '#fff',
    color: '#146b86',
    fontSize: 18,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  scrollView: {
    backgroundColor: '#f3f3f3',
  },
  engine: {
    position: 'absolute',
    right: 0,
  },
  body: {
    backgroundColor: '#fff',
  },
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
    color: '#444',
  },
  highlight: {
    fontWeight: '700',
  },
  footer: {
    color: '#444',
    fontSize: 12,
    fontWeight: '600',
    padding: 4,
    paddingRight: 12,
    textAlign: 'right',
  },
});

export default App;
