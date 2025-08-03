import React from "react";
import { Image, ScrollView, TouchableOpacity } from "react-native";
import stickers from "../assets/stickers/index";

export default function StickerPicker({
  onSelect,
}: {
  onSelect?: (sticker: any) => void;
}) {
  return (
    <ScrollView horizontal style={{ padding: 10 }}>
      {stickers.map((sticker, index) => (
        <TouchableOpacity key={index} onPress={() => onSelect?.(sticker)}>
          <Image
            source={sticker}
            style={{ width: 50, height: 50, marginRight: 10 }}
          />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
