import { formatCurrency } from '@/lib/utils';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HOME_BALANCE, HOME_USER } from '../../../constants/data';
import { icons } from '../../../constants/icons';
import image from '../../../constants/image';

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <View className="p-4">
        <View className="home-header p-3">
          <View className="home-user ">
            <Image
              source={image.avatar}

              style={{ width: 70, height: 70 }}
            />
            <Text className="home-user-name">{HOME_USER.name}</Text>
          </View>

          <Image
            source={icons.add}
            style={{ width: 40, height: 40 }}
            className="border rounded-full "
          />
        </View>
        <View className="home-balance-card ">
          <Text className="home-balance-label ">Balance</Text>

          <View className="home-balance-row">
            <Text className="home-balance-amount">
              {formatCurrency(HOME_BALANCE.amount)}
            </Text>
            <Text className="home-balance-date"></Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
