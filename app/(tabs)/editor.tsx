"use client";
import * as MediaLibrary from "expo-media-library";
import { useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import { Button, StyleSheet, View } from "react-native";
import { captureRef } from "react-native-view-shot";
import CanvasEditor from "../components/CanvasEditor";
import StickerPicker from "../components/StickerPicker";

export default function EditorScreen() {
  const { uri } = useLocalSearchParams();
  const { image } = useLocalSearchParams();
  const editorRef = useRef(null);
  const [stickers, setStickers] = useState<any[]>([]);
  const [showStickers, setShowStickers] = useState(false);

  const saveImage = async () => {
    const permission = await MediaLibrary.requestPermissionsAsync();
    if (!permission.granted) return alert("Permission denied");

    const uri = await captureRef(editorRef, { format: "png", quality: 1 });
    await MediaLibrary.saveToLibraryAsync(uri);
    alert("Saved to gallery!");
  };

  return (
    <View style={styles.container}>
      <View ref={editorRef} collapsable={false} style={styles.editor}>
        <CanvasEditor imageUri={image as string} stickers={stickers} />
      </View>

      {showStickers && (
        <StickerPicker
          onSelect={(sticker) => setStickers((prev) => [...prev, sticker])}
        />
      )}

      <View style={styles.buttons}>
        <Button title="S" onPress={() => setShowStickers((prev) => !prev)} />
        <Button title="Save" onPress={saveImage} />
        <Button title="Discard" onPress={() => alert("Discarded")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  editor: { flex: 1 },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },
});
