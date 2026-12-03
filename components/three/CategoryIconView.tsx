"use client";

import { View } from "@react-three/drei";
import type { CategoryItem } from "@/lib/types";
import CategoryIcon3D from "./CategoryIcon3D";

/**
 * A drei <View>: a plain div in the card that the shared CategoriesCanvas
 * draws this icon into. Lazy-loaded so three.js isn't in the first bundle.
 */
export default function CategoryIconView(props: { icon: CategoryItem["icon"]; animate: boolean; hovered: boolean }) {
  return (
    <View className="absolute inset-0">
      <CategoryIcon3D {...props} />
    </View>
  );
}
