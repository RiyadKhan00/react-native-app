import ListHeading from '@/components/ListHeading';
import SubscriptionCard from '@/components/SubscriptionCard';
import UpcommingSubscriptionCard from '@/components/UpcommingSubscriptionCard';
import { formatCurrency } from '@/lib/utils';
import dayjs from 'dayjs';
import { useState } from 'react';
import { FlatList, Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  HOME_BALANCE,
  HOME_SUBSCRIPTIONS,
  HOME_USER,
  UPCOMING_SUBSCRIPTIONS,
} from '../../../constants/data';
import { icons } from '../../../constants/icons';
import image from '../../../constants/image';

export default function Index() {
  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<
    string | null
  >(null);

  return (
    <SafeAreaView className="flex-1 bg-background p-4" style={{ padding: 16 }}>
      {/* All subscription */}

      {/* <View className="p-4 flex-1"> */}
      <FlatList
        ListHeaderComponent={() => (
          <>
            {/* home header */}
            <View className="home-header">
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
            {/* card section */}
            <View className="home-balance-card ">
              <Text className="home-balance-label ">Balance</Text>

              <View className="home-balance-row">
                <Text className="home-balance-amount">
                  {formatCurrency(HOME_BALANCE.amount)}
                </Text>
                <Text className="home-balance-date">
                  {dayjs(HOME_BALANCE.nextRenewalDate).format('MM/DD')}
                </Text>
              </View>
            </View>
            {/* upcomming */}
            <View className="mb-5">
              <ListHeading title="Upcomming" />

              <FlatList
                data={UPCOMING_SUBSCRIPTIONS}
                renderItem={({ item }) => (
                  <UpcommingSubscriptionCard {...item} />
                )}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}

                ListEmptyComponent={
                  <Text className="home-empty-state">
                    no upcoming renwals yet
                  </Text>
                }
              />
            </View>
            <ListHeading title="All Subscription" />
          </>
        )}
        data={HOME_SUBSCRIPTIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SubscriptionCard
            {...item}
            expanded={expandedSubscriptionId === item.id}
            onPress={() =>
              setExpandedSubscriptionId((currentId) =>
                currentId === item.id ? null : item.id,
              )
            }
          />
        )}
        extraData={expandedSubscriptionId}
        ItemSeparatorComponent={() => <View className="h-4" />}
        showsHorizontalScrollIndicator={false}
        ListEmptyComponent={
          <Text className="home-empty-state">No subscriptions yes</Text>
        }
        contentContainerClassName=" pb-20"
      />
      {/* </View> */}
    </SafeAreaView>
  );
}
