import { Canvas, Path, Skia } from "@shopify/react-native-skia";
import React, { useCallback, useRef, useState } from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

const { width, height } = Dimensions.get("window");

export default function CanvasEditor({
  imageUri,
  stickers = [],
}: {
  imageUri: string;
  stickers?: any[];
}) {
  const [paths, setPaths] = useState<ReturnType<typeof Skia.Path.Make>[]>([]);
  const currentPath = useRef<ReturnType<typeof Skia.Path.Make> | null>(null);

  const startPath = useCallback((x: number, y: number) => {
    const p = Skia.Path.Make();
    p.moveTo(x, y);
    currentPath.current = p;
    setPaths((prev) => [...prev, p]);
  }, []);

  const extendPath = useCallback((x: number, y: number) => {
    if (currentPath.current) {
      currentPath.current.lineTo(x, y);
    }
  }, []);

  const panGesture = Gesture.Pan()
    .onBegin(({ x, y }) => startPath(x, y))
    .onUpdate(({ x, y }) => extendPath(x, y));

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: imageUri }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Drawing Canvas */}
      <GestureDetector gesture={panGesture}>
        <Canvas style={StyleSheet.absoluteFill}>
          {paths.map((p, i) => (
            <Path
              key={i}
              path={p}
              color="black"
              style="stroke"
              strokeWidth={4}
            />
          ))}
        </Canvas>
      </GestureDetector>

      {/* Stickers on top */}
      {stickers.map((sticker, index) => (
        <Image
          key={index}
          source={sticker}
          style={{
            position: "absolute",
            top: 50 + index * 60, // stack stickers vertically for now
            left: 20,
            width: 50,
            height: 50,
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height,
    position: "relative",
  },
  image: {
    width,
    height,
    position: "absolute",
  },
});
