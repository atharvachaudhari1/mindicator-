// Web stub for react-native-maps (native-only module)
import React from 'react';
import { View, Text } from 'react-native';

const MapView = (props) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#e0e0e0' }}>
    <Text>Map view is available in the mobile app.</Text>
  </View>
);

const Marker = () => null;
const Callout = ({ children }) => <View>{children}</View>;

export default MapView;
export { Marker, Callout };
