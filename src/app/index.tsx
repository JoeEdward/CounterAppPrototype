import Entypo from '@expo/vector-icons/Entypo';
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {

  const [currentCount, setCurrentCount] = useState<number>(0);

  const incrementCount = () => {
    setCurrentCount(currentCount + 1);
    console.log("incremented", currentCount);
  }

  const decrementCount = () => {
    setCurrentCount(currentCount - 1);
    console.log("decremented", currentCount);
  }

  const sendApiRequest = async () => {
    console.log("sending api request");
  }

  useEffect(() => {
    const handler = setTimeout(() => {
      sendApiRequest();
    }, 1000);
    
    return () => {
      clearTimeout(handler);
    }
  }, [currentCount]);


  return (
    <View style={[
      styles.container,
      {
        flexDirection: "row",
      }
    ]}>
      <View style={{ backgroundColor: "red", width: '45%', height: '100%' }}>
        <Pressable
          onPress={decrementCount}
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <Entypo name="minus" size={24} color="white" />
        </Pressable>
      </View>
      <View style={{ width: '10%', flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <Text>{currentCount}</Text>
      </View>
      <View style={{ backgroundColor: "green", width: '45%', height: '100%' }}>
        <Pressable
          onPress={incrementCount}
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <Entypo name="plus" size={24} color="white" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
