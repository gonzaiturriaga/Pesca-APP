import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { usePesca } from "@/components/AppContext";
import {
  colors,
  CommunityCard,
  HorizontalWaters,
  Screen,
  SearchPill,
  SectionTitle,
  TopBar
} from "@/components/ui";
import { images } from "@/data/catalog";

export default function Home() {
  const router = useRouter();
  const { currentUser, data, feedCatches, setSelectedWaterId, toggleLike, topWaters } = usePesca();
  const displayName = currentUser?.name?.split(" ")[0] || "Nico";

  function openWater(water) {
    if (!water) return;
    setSelectedWaterId(water.id);
    router.push("/mapa");
  }

  return (
    <Screen>
      <TopBar />
      <SearchPill />
      <View style={local.hero}>
        <Image source={{ uri: images.waters.baker }} style={StyleSheet.absoluteFillObject} />
        <View style={local.heroOverlay} />
        <View style={local.weatherPill}>
          <MaterialCommunityIcons name="weather-partly-cloudy" color="#fff" size={19} />
          <Text style={local.weatherStrong}>14°</Text>
          <MaterialCommunityIcons name="map-marker" color="#fff" size={17} />
          <Text style={local.weatherText}>Coyhaique, Aysén</Text>
        </View>
        <Text style={local.heroTitle}>¡Buen día, {displayName}!</Text>
        <Text style={local.heroText}>Planifica tu próxima salida, comparte tus capturas y conecta con la comunidad de pesca dulce de Chile.</Text>
        <TouchableOpacity style={local.heroCta} onPress={() => router.push("/mapa")}>
          <MaterialCommunityIcons name="crosshairs-gps" color="#fff" size={22} />
          <Text style={local.heroCtaText}>Tu próxima aventura te espera</Text>
          <MaterialCommunityIcons name="chevron-right" color="#fff" size={20} />
        </TouchableOpacity>
      </View>

      <View style={local.shortcutGrid}>
        <Shortcut icon="map-marker-radius-outline" title="Mapa" text="Encuentra los mejores spots" onPress={() => router.push("/mapa")} />
        <Shortcut icon="book-open-variant" title="Logbook" text="Registra tus salidas" onPress={() => router.push("/captura")} />
        <Shortcut icon="account-group-outline" title="Guías" text="Conecta con guías locales" onPress={() => openWater(topWaters[0])} />
        <Shortcut icon="weather-partly-cloudy" title="Pronóstico" text="Clima y condiciones" onPress={() => router.push("/pronostico")} />
      </View>

      <SectionTitle title="Aguas destacadas" action="Ver todas" onPress={() => router.push("/mapa")} />
      <HorizontalWaters waters={topWaters} onPressWater={openWater} />

      <SectionTitle title="Comunidad" action="Ver feed" />
      <View style={local.communityList}>
        {feedCatches.slice(0, 3).map((item) => (
          <CommunityCard
            key={item.id}
            item={item}
            data={data}
            onLike={() => toggleLike(item.id)}
            onWaterPress={() => openWater(data.waters.find((water) => water.id === item.waterId))}
          />
        ))}
      </View>
    </Screen>
  );
}

function Shortcut({ icon, title, text, onPress }) {
  return (
    <TouchableOpacity style={local.shortcutCard} onPress={onPress}>
      <View style={local.shortcutIcon}>
        <MaterialCommunityIcons name={icon} color={colors.teal} size={26} />
      </View>
      <Text style={local.shortcutTitle}>{title}</Text>
      <Text style={local.shortcutText}>{text}</Text>
    </TouchableOpacity>
  );
}

const local = StyleSheet.create({
  hero: {
    minHeight: 318,
    marginHorizontal: -14,
    marginTop: 14,
    padding: 18,
    justifyContent: "flex-end",
    overflow: "hidden"
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(5,45,61,0.48)"
  },
  weatherPill: {
    position: "absolute",
    top: 18,
    left: 18,
    right: 18,
    minHeight: 42,
    paddingHorizontal: 13,
    borderRadius: 21,
    backgroundColor: "rgba(12,111,134,0.74)",
    flexDirection: "row",
    alignItems: "center",
    gap: 7
  },
  weatherStrong: {
    color: "#fff",
    fontWeight: "900"
  },
  weatherText: {
    color: "#fff",
    flex: 1,
    fontSize: 12,
    fontWeight: "800"
  },
  heroTitle: {
    color: "#fff",
    fontSize: 32,
    lineHeight: 35,
    fontWeight: "900",
    maxWidth: 350
  },
  heroText: {
    marginTop: 10,
    color: "#fff",
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "700",
    maxWidth: 350
  },
  heroCta: {
    alignSelf: "flex-start",
    marginTop: 22,
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: colors.teal,
    flexDirection: "row",
    alignItems: "center",
    gap: 7
  },
  heroCtaText: {
    color: "#fff",
    fontWeight: "900"
  },
  shortcutGrid: {
    marginTop: -22,
    flexDirection: "row",
    gap: 10
  },
  shortcutCard: {
    flex: 1,
    minHeight: 124,
    paddingHorizontal: 6,
    paddingVertical: 12,
    borderRadius: 18,
    alignItems: "center",
    backgroundColor: "#fff",
    shadowColor: "#0d3150",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3
  },
  shortcutIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.tealSoft
  },
  shortcutTitle: {
    marginTop: 7,
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  shortcutText: {
    marginTop: 3,
    color: colors.ink2,
    fontSize: 10,
    lineHeight: 13,
    textAlign: "center",
    fontWeight: "650"
  },
  communityList: {
    gap: 12
  }
});
