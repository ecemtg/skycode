import { Text, View } from 'react-native';
import { CONSULTS } from '../../../lib/consult';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      {Object.values(CONSULTS).map((c) => <Text key={c.id}>{c.text.tr.title}</Text>)}
    </View>
  );
}
