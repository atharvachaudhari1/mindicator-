// Web stub - react-native-maps is native-only
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { RegulatorAPI } from '../../services/api';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SustainabilityMap() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [zones, setZones] = useState<any[]>([]);

  useEffect(() => {
    loadMapData();
  }, []);

  const loadMapData = async () => {
    try {
      const data = await RegulatorAPI.getMapData();
      setZones(Array.isArray(data) ? data : []);
    } catch {
      setZones([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={28} color="#333" onPress={() => router.back()} />
        <Text style={styles.title}>Sustainability Monitor 🌍</Text>
      </View>

      <View style={styles.webNotice}>
        <Text style={styles.webNoticeText}>
          Interactive map is available in the mobile app.
        </Text>
        <Text style={styles.webNoticeSub}>View zone data below:</Text>
      </View>

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#2e7d32" />
          <Text>Loading zone data...</Text>
        </View>
      ) : (
        <ScrollView style={styles.list}>
          {zones.length === 0 ? (
            <Text style={styles.emptyText}>No zone data yet.</Text>
          ) : (
            zones.map((zone, index) => (
              <View key={index} style={styles.zoneCard}>
                <View style={[styles.dot, { backgroundColor: zone.zone_status === 'RED' ? 'red' : 'green' }]} />
                <View>
                  <Text style={styles.zoneCrop}>{zone.crop}</Text>
                  <Text>Farmer: {zone.farmer}</Text>
                  <Text style={{ fontWeight: 'bold', color: zone.zone_status === 'RED' ? 'red' : 'green' }}>
                    Status: {zone.zone_status}
                  </Text>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      )}

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: 'green' }]} />
          <Text>Safe Harvest</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: 'red' }]} />
          <Text>Over-Farming Detected</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)', padding: 15, paddingTop: 50,
  },
  title: { fontSize: 18, fontWeight: 'bold', marginLeft: 10, color: '#2e7d32' },
  webNotice: { padding: 20, backgroundColor: '#e8f5e9' },
  webNoticeText: { fontSize: 14, color: '#2e7d32', marginBottom: 4 },
  webNoticeSub: { fontSize: 12, color: '#666' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { flex: 1, padding: 15 },
  emptyText: { textAlign: 'center', color: '#666', marginTop: 40 },
  zoneCard: { flexDirection: 'row', alignItems: 'center', padding: 12, marginBottom: 8, backgroundColor: '#fff', borderRadius: 8 },
  zoneCrop: { fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  legend: { flexDirection: 'row', padding: 15, gap: 20, backgroundColor: 'white' },
  legendItem: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
});
