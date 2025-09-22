import "./global.css"
import React, { useState } from "react";
import { SafeAreaView, View, Text, TouchableOpacity, StatusBar } from "react-native";

const QUOTES: Quote[] = [
  { id: 1, text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { id: 2, text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { id: 3, text: "Do not wait to strike till the iron is hot; but make it hot by striking.", author: "William Butler Yeats" },
  { id: 4, text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
  { id: 5, text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { id: 6, text: "The harder the conflict, the greater the triumph.", author: "George Washington" },
  { id: 7, text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { id: 8, text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
];

const getRandomIndex = (excludeIndex?: number) => {
  if (QUOTES.length <= 1) return 0;
  let idx = Math.floor(Math.random() * QUOTES.length);
  // ensure different quote when possible
  while (excludeIndex !== undefined && idx === excludeIndex) {
    idx = Math.floor(Math.random() * QUOTES.length);
  }
  return idx;
};

const Index: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(() => getRandomIndex());

  const handleNewQuote = () => {
    setCurrentIndex(prev => getRandomIndex(prev));
  };

  const quote = QUOTES[currentIndex];

  return (
    <SafeAreaView className="flex-1 bg-gray-300">
      <StatusBar barStyle="dark-content" backgroundColor="#f3f4f6" />
      <View className="flex-1 px-6 py-8">
        {/* Header */}
        <View className="items-center mb-8">
          <Text className="text-2xl font-bold text-gray-800">📖 Random Quote</Text>
        </View>

        {/* Quote Card */}
        <View className="flex-1 justify-center">
          <View className="bg-white rounded-2xl p-6 mx-2 shadow-lg">
            <Text
              className="text-lg text-gray-700 text-center leading-relaxed mb-4"
            >
              “{quote.text}”
            </Text>
            <Text className="text-sm text-gray-500 text-right italic">~ {quote.author}</Text>
          </View>
        </View>

        {/* Button */}
        <View className="items-center mt-8">
          <TouchableOpacity
            onPress={handleNewQuote}
            activeOpacity={0.8}
            className="bg-blue-600 px-6 py-3 rounded-lg"
            accessibilityRole="button"
            accessibilityLabel="New Quote"
          >
            <Text className="text-white font-semibold">New Quote</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Index;
