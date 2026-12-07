import { Link, useLocalSearchParams } from 'expo-router';

import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SubscriptionDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <SafeAreaView className="flex-1 items-center justify-center p-5">
      <Text>SubscriptionDetail : {id}</Text>
      <Link href="/">
        <Text>Go Home</Text>
      </Link>
    </SafeAreaView>
  );
};

export default SubscriptionDetail;
