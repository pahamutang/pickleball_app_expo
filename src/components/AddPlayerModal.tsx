import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { AppColors } from '../colors';
import { Player, generateId } from '../types';

export default function AddPlayerModal({
  visible,
  onCancel,
  onSubmit,
}: {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (player: Player) => void;
}) {
  const [name, setName] = useState('');
  const [fee, setFee] = useState('100');
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setName('');
    setFee('100');
    setError(null);
  };

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const feeValue = parseFloat(fee.trim());
    if (!trimmedName) {
      setError('Enter a name');
      return;
    }
    if (isNaN(feeValue) || feeValue < 0) {
      setError('Enter a valid amount');
      return;
    }
    onSubmit({
      id: generateId(),
      name: trimmedName,
      courtFee: feeValue,
      courtFeePaid: false,
      orders: [],
    });
    reset();
  };

  const handleCancel = () => {
    reset();
    onCancel();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleCancel}>
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <Text style={styles.title}>Add Player</Text>

          <Text style={styles.label}>Player name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            autoFocus
            placeholder="e.g. Juan"
          />

          <Text style={styles.label}>Court fee (₱)</Text>
          <TextInput
            style={styles.input}
            value={fee}
            onChangeText={setFee}
            keyboardType="decimal-pad"
          />

          {error && <Text style={styles.error}>{error}</Text>}

          <View style={styles.actions}>
            <Pressable onPress={handleCancel} style={styles.textBtn}>
              <Text style={styles.textBtnLabel}>Cancel</Text>
            </Pressable>
            <Pressable onPress={handleSubmit} style={styles.filledBtn}>
              <Text style={styles.filledBtnLabel}>Add</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 24 },
  dialog: { backgroundColor: '#fff', borderRadius: 14, padding: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' },
  label: { fontSize: 12, color: '#666', marginTop: 10, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  error: { color: AppColors.crimsonRed, fontSize: 12, marginTop: 8 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 20, gap: 12 },
  textBtn: { paddingVertical: 10, paddingHorizontal: 8 },
  textBtnLabel: { color: AppColors.forestGreen, fontWeight: '600' },
  filledBtn: {
    backgroundColor: AppColors.forestGreen,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  filledBtnLabel: { color: '#fff', fontWeight: '600' },
});
