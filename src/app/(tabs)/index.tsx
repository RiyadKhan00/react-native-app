import { Image, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import image from '../../../constants/image';

export default function Index() {
  return (
    <SafeAreaView className="fex-1 bg-background p-5">
      <View className="p-5 ">
        <View className=" tabs-active p-5">
          <Image source={image.avatar} className="home-avatar" />
        </View>

        <View className="bg-red-500 size-10"></View>
      </View>
    </SafeAreaView>
  );
}
