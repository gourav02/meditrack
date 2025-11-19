import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useUserStore } from '../store/useUserStore';
import { COLORS } from '../constants/theme';

export const ProfileScreen = () => {
  const { user, setUser } = useUserStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      {user ? (
        <>
          <Text>Welcome, {user.email}</Text>
          <Button title="Logout" onPress={() => setUser(null)} />
        </>
      ) : (
        <Text>Not logged in</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.light.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.light.text,
    marginBottom: 20,
  },
});
