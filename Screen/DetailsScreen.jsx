// screens/DetailsScreen.js
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Text,
  Button,
  SegmentedButtons,
  DataTable,
  Surface,
} from 'react-native-paper';
import useStore from '../store'; // adjust path if different

export default function DetailsScreen({ navigation }) {
  // read form summary and lowerData from store
  const form = useStore(s => s.form);
  const lowerData = useStore(s => s.lowerData);

  // current tab: W, K, M, P
  const [tab, setTab] = useState('W');

  // render upper summary card — left/right layout
  const UpperSummary = () => {
    const dateStr = form?.date ? new Date(form.date).toLocaleDateString() : '-';
    return (
      <Card style={styles.summaryCard} elevation={3}>
        <Card.Content>
          <View style={styles.summaryRow}>
            <View style={styles.summaryCol}>
              <Text style={styles.summaryLabel}>Date</Text>
              <Text style={styles.summaryValue}>{dateStr}</Text>
            </View>
            <View style={styles.summaryCol}>
              <Text style={styles.summaryLabel}>Recipe</Text>
              <Text style={styles.summaryValue}>{form?.recipe || '-'}</Text>
            </View>
          </View>

          <View style={styles.summaryRow}>
            <View style={styles.summaryCol}>
              <Text style={styles.summaryLabel}>Batch Code</Text>
              <Text style={styles.summaryValue}>{form?.batchCode || '-'}</Text>
            </View>
            <View style={styles.summaryCol}>
              <Text style={styles.summaryLabel}>Kneader</Text>
              <Text style={styles.summaryValue}>{form?.kneader || '-'}</Text>
            </View>
          </View>

          <View style={{ marginTop: 8 }}>
            <Text style={styles.summaryLabel}>Operator Name</Text>
            <Text style={styles.summaryValue}>{form?.operatorName || '-'}</Text>
          </View>
        </Card.Content>
      </Card>
    );
  };

  // Lower content renderers
  const renderW = () => {
    const data = lowerData?.W ?? [];
    return (
      <View style={styles.lowerInner}>
        <DataTable>
          <DataTable.Header style={styles.tableHeader}>
            <DataTable.Title>RM</DataTable.Title>
            <DataTable.Title numeric>STD</DataTable.Title>
            <DataTable.Title numeric>ACT</DataTable.Title>
          </DataTable.Header>
          {data.map(r => (
            <DataTable.Row key={r.id}>
              <DataTable.Cell>{r.RM}</DataTable.Cell>
              <DataTable.Cell numeric>{r.STD}</DataTable.Cell>
              <DataTable.Cell numeric>{r.ACT}</DataTable.Cell>
            </DataTable.Row>
          ))}
        </DataTable>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('SomeNext', { tab: 'W' })}
          style={styles.okButton}
        >
          OK
        </Button>
      </View>
    );
  };

  const renderK = () => {
    const data = lowerData?.K ?? [];
    return (
      <View style={styles.lowerInner}>
        <DataTable>
          <DataTable.Header>
            <DataTable.Title>S</DataTable.Title>
            <DataTable.Title numeric>STD</DataTable.Title>
            <DataTable.Title numeric>ACT</DataTable.Title>
          </DataTable.Header>
          {data.map(r => (
            <DataTable.Row key={r.id}>
              <DataTable.Cell>{r.S}</DataTable.Cell>
              <DataTable.Cell numeric>{r.STD}</DataTable.Cell>
              <DataTable.Cell numeric>{r.ACT}</DataTable.Cell>
            </DataTable.Row>
          ))}
        </DataTable>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('SomeNext', { tab: 'K' })}
          style={styles.okButton}
        >
          OK
        </Button>
      </View>
    );
  };

  const renderM = () => {
    const data = lowerData?.M ?? [];
    return (
      <View style={styles.lowerInner}>
        <FlatList
          data={data}
          keyExtractor={i => i.id}
          renderItem={({ item }) => (
            <Surface style={styles.sheetCard}>
              <Text style={styles.sheetText}>Time: {item.Time}</Text>
              <Text style={styles.sheetText}>Sheet: {item.Sheet}</Text>
            </Surface>
          )}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        />
        <Button
          mode="contained"
          onPress={() => navigation.navigate('SomeNext', { tab: 'M' })}
          style={styles.okButton}
        >
          OK
        </Button>
      </View>
    );
  };

  const renderP = () => {
    const data = lowerData?.P ?? [];
    return (
      <View style={styles.lowerInner}>
        <DataTable>
          <DataTable.Header>
            <DataTable.Title>Piece</DataTable.Title>
            <DataTable.Title>Bins</DataTable.Title>
            <DataTable.Title numeric>Dump Wt</DataTable.Title>
            <DataTable.Title numeric>Hardness</DataTable.Title>
          </DataTable.Header>
          {data.map(r => (
            <DataTable.Row key={r.id}>
              <DataTable.Cell>{r.Piece}</DataTable.Cell>
              <DataTable.Cell>{r.Bins}</DataTable.Cell>
              <DataTable.Cell numeric>{r.DumpWt}</DataTable.Cell>
              <DataTable.Cell numeric>{r.Hardness}</DataTable.Cell>
            </DataTable.Row>
          ))}
        </DataTable>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('SomeNext', { tab: 'P' })}
          style={styles.okButton}
        >
          OK
        </Button>
      </View>
    );
  };

  const lowerContent = () => {
    if (tab === 'W') return renderW();
    if (tab === 'K') return renderK();
    if (tab === 'M') return renderM();
    return renderP();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <UpperSummary />

      <Card style={styles.lowerCard}>
        <Card.Content>
          <SegmentedButtons
            value={tab}
            onValueChange={setTab}
            buttons={[
              { value: 'W', label: 'W' },
              { value: 'K', label: 'K' },
              { value: 'M', label: 'M' },
              { value: 'P', label: 'P' },
            ]}
            style={styles.segment}
          />

          <View style={styles.lowerArea}>{lowerContent()}</View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#f6f7fb',
    paddingBottom: 40,
  },
  summaryCard: {
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryCol: { flex: 1, paddingRight: 8 },
  summaryLabel: { color: '#6b7280', fontSize: 13 },
  summaryValue: { color: '#111827', fontSize: 16, fontWeight: '600' },

  lowerCard: {
    borderRadius: 12,
    backgroundColor: '#fff',
    paddingBottom: 8,
  },
  segment: {
    marginBottom: 12,
  },
  lowerArea: {
    minHeight: 260,
    // visually separate with light border-top
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 12,
  },
  lowerInner: {
    paddingHorizontal: 4,
    paddingBottom: 12,
  },
  okButton: {
    marginTop: 12,
    alignSelf: 'center',
    width: 120,
  },
  sheetCard: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#f8fafc',
  },
  sheetText: {
    color: '#111827',
    fontSize: 15,
  },
});
