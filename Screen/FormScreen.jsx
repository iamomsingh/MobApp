import React, { useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import useStore from '../store'; // adjust path if your store.js location is different

function FormScreen({ navigation }) {
  // local UI state for date picker visibility
  const [showDatePicker, setShowDatePicker] = useState(false);

  // read form from Zustand (so UI reflects store if it's already filled)
  const form = useStore(s => s.form);
  const setFormField = useStore(s => s.setFormField);
  const setForm = useStore(s => s.setForm);

  // using form from store for initial values — keep local controlled behaviour by reading/writing store fields directly
  const date = form.date ? new Date(form.date) : new Date();
  const recipe = form.recipe ?? '';
  const batchCode = form.batchCode ?? '';
  const kneader = form.kneader ?? '33L';
  const totalOrder =
    form.totalOrder !== undefined ? String(form.totalOrder) : '';

  const onChangeDate = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      // save ISO string to state so it serializes well for backend later
      setFormField('date', selectedDate.toISOString());
    }
  };

  const handleSubmit = () => {
    // validation: required fields
    if (!recipe.trim() || !batchCode.trim() || !totalOrder.trim()) {
      Alert.alert(
        'Validation',
        'Please fill all required fields: Recipe, Batch Code, Total Order',
      );
      return;
    }

    const payload = {
      date: form.date ?? new Date().toISOString(),
      recipe: recipe.trim(),
      batchCode: batchCode.trim().toUpperCase(),
      kneader: kneader,
      totalOrder: Number(totalOrder),
      // numberOfBatches, shift, operatorName left as-is for now (backend will calculate)
      numberOfBatches: form.numberOfBatches || '',
      shift: form.shift || '',
      operatorName: form.operatorName || '',
    };

    // Save to zustand store
    setForm(payload);

    // debug log (remove in production)
    console.log('Saved form to zustand:', payload);

    // navigate — passing data is optional because it's in store; still keep for compatibility
    navigation.navigate('Details', { formData: payload });
  };

  // helpers to link TextInput -> store
  const onChangeTextField = field => text => setFormField(field, text);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Create Production Order</Text>
        <Text style={styles.subtitle}>Fill the details below</Text>

        <View style={styles.card}>
          {/* Date */}
          <Text style={styles.label}>Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={styles.dateText}>{date.toDateString()}</Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onChangeDate}
            />
          )}

          {/* Recipe */}
          <Text style={styles.label}>Recipe</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter recipe name / description"
            placeholderTextColor="#9ca3af"
            value={recipe}
            onChangeText={onChangeTextField('recipe')}
          />

          {/* Batch Code */}
          <Text style={styles.label}>Batch Code</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. BATCH-001A"
            placeholderTextColor="#9ca3af"
            value={batchCode}
            onChangeText={t => setFormField('batchCode', t.toUpperCase())}
            autoCapitalize="characters"
          />

          {/* Kneader */}
          <Text style={styles.label}>Kneader</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={kneader}
              onValueChange={itemValue => setFormField('kneader', itemValue)}
            >
              <Picker.Item label="33L" value="33L" />
              <Picker.Item label="55L" value="55L" />
            </Picker>
          </View>

          {/* Total Order */}
          <Text style={styles.label}>Total Order (kg)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter total order quantity"
            placeholderTextColor="#9ca3af"
            value={totalOrder}
            onChangeText={onChangeTextField('totalOrder')}
            keyboardType="numeric"
          />

          {/* NOTE: No of batches & shift will be calculated in backend later */}

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Start</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f172a', // deep slate
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e5e7eb',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 16,
  },
  card: {
    flexGrow: 1,
    backgroundColor: '#020617',
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#d1d5db',
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#374151',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#e5e7eb',
    backgroundColor: '#020617',
  },
  dateButton: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#374151',
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: 'center',
    backgroundColor: '#020617',
  },
  dateText: {
    fontSize: 14,
    color: '#e5e7eb',
  },
  pickerWrapper: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#374151',
    overflow: 'hidden',
    marginBottom: 4,
    backgroundColor: '#020617',
  },
  button: {
    marginTop: 24,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#6366f1',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#f9fafb',
  },
});

export default FormScreen;
