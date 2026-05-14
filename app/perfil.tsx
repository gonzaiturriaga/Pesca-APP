import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { usePesca } from "@/components/AppContext";
import { Avatar, colors, FeatureWaterCard, Metric, Screen, SectionTitle } from "@/components/ui";
import { images } from "@/data/catalog";

export default function Perfil() {
  const router = useRouter();
  const { currentUser, data, setSelectedWaterId } = usePesca();
  const catches = data.catches.filter((item) => item.userId === currentUser?.id);
  const favWaters = data.waters.filter((water) => currentUser?.favoriteWaters.includes(water.id));

  function openWater(water) {
    setSelectedWaterId(water.id);
    router.push("/mapa");
  }

  return (
    <Screen>
      <View style={local.hero}>
        <Image source={{ uri: images.waters.baker }} style={StyleSheet.absoluteFillObject} />
        <View style={local.heroOverlay} />
        <View style={local.profileAvatar}>
          <Avatar user={currentUser} size={90} />
        </View>
        <TouchableOpacity style={local.cameraButton}>
          <MaterialCommunityIcons name="camera-outline" color={colors.ink} size={20} />
        </TouchableOpacity>
        <Text style={local.name}>Nicolás Bravo</Text>
        <View style={local.levelRow}>
          <Text style={local.level}>★ Nivel 24</Text>
          <Text style={local.level}>Pescador Experto</Text>
        </View>
        <Text style={local.location}>⌖ Coyhaique, Aysén</Text>
      </View>

      <View style={local.bioCard}>
        <Text style={local.bio}>Apasionado por la pesca con mosca y la naturaleza. Explorando ríos y lagos de Chile, siempre en busca de nuevas aventuras.</Text>
        <Text style={local.follow}>Desde mayo 2022   <Text style={local.bold}>87</Text> Seguidores   <Text style={local.bold}>63</Text> Siguiendo</Text>
      </View>

      {currentUser?.role === "admin" ? (
        <TouchableOpacity style={local.adminButton} onPress={() => router.push("/admin")}>
          <MaterialCommunityIcons name="shield-check-outline" color="#fff" size={22} />
          <Text style={local.adminText}>Abrir panel Admin</Text>
          <MaterialCommunityIcons name="chevron-right" color="#fff" size={22} />
        </TouchableOpacity>
      ) : null}

      <SectionTitle title="Capturas recientes" action="Ver todas" />
      <View style={local.captureRow}>
        {(catches.length ? catches : data.catches).slice(0, 3).map((item) => {
          const water = data.waters.find((candidate) => candidate.id === item.waterId);
          return (
            <TouchableOpacity key={item.id} style={local.catchTile} onPress={() => water && openWater(water)}>
              <Image source={{ uri: item.image }} style={StyleSheet.absoluteFillObject} />
              <View style={local.tileScrim} />
              <Text style={local.tileBadge}>{item.lengthCm} cm</Text>
              <Text style={local.tileTitle}>{item.species}</Text>
              <Text style={local.tileMeta}>{water?.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <SectionTitle title="Lugares favoritos" action="Ver todas" />
      <View style={local.waterRow}>
        {(favWaters.length ? favWaters : data.waters.slice(0, 4)).slice(0, 4).map((water) => (
          <FeatureWaterCard key={water.id} water={water} compact onPress={() => openWater(water)} />
        ))}
      </View>

      <SectionTitle title="Estadísticas personales" />
      <View style={local.metricGrid}>
        <Metric icon="fish" value="236" label="Capturas" detail="" />
        <Metric icon="format-list-bulleted-type" value="18" label="Especies" detail="" />
        <Metric icon="ruler" value="73 cm" label="Mejor tamaño" detail="Salmón Chinook" />
        <Metric icon="calendar" value="14" label="Salidas" detail="Este mes" />
      </View>

      <SectionTitle title="Waypoints privados" action="Ver todos" />
      <View style={local.waypoints}>
        {data.waypoints.concat([{ id: "w-2", name: "Corriente Los Coihues", note: "Río Maullín, Llanquihue" }]).slice(0, 2).map((wp, index) => (
          <View key={wp.id} style={local.waypoint}>
            <MaterialCommunityIcons name="map-marker" color={colors.teal} size={30} />
            <View style={local.waypointCopy}>
              <Text style={local.waypointTitle}>{index === 0 ? "Poza El Descanso" : wp.name}</Text>
              <Text style={local.waypointNote}>{wp.note}</Text>
            </View>
            <Text style={local.waypointType}>Río</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const local = StyleSheet.create({
  hero: {
    minHeight: 286,
    marginHorizontal: -14,
    paddingTop: 44,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden"
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(3,28,43,0.52)"
  },
  profileAvatar: {
    width: 98,
    height: 98,
    borderRadius: 49,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#fff"
  },
  cameraButton: {
    marginTop: -28,
    marginLeft: 78,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff"
  },
  name: {
    marginTop: 12,
    color: "#fff",
    fontSize: 28,
    fontWeight: "900"
  },
  levelRow: {
    marginTop: 8,
    flexDirection: "row",
    gap: 8
  },
  level: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    color: "#fff",
    fontSize: 12,
    fontWeight: "900",
    backgroundColor: "rgba(0,127,146,0.72)"
  },
  location: {
    marginTop: 10,
    color: "#fff",
    fontWeight: "800"
  },
  bioCard: {
    marginTop: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "#fff"
  },
  bio: {
    color: colors.ink2,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "650"
  },
  follow: {
    marginTop: 12,
    color: colors.muted,
    fontWeight: "750"
  },
  bold: {
    color: colors.ink,
    fontWeight: "900"
  },
  adminButton: {
    marginTop: 14,
    minHeight: 52,
    paddingHorizontal: 15,
    borderRadius: 17,
    backgroundColor: colors.ink,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8
  },
  adminText: {
    color: "#fff",
    fontWeight: "900"
  },
  captureRow: {
    flexDirection: "row",
    gap: 10
  },
  catchTile: {
    flex: 1,
    height: 132,
    borderRadius: 14,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: 10
  },
  tileScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.30)"
  },
  tileBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    color: "#fff",
    fontSize: 11,
    fontWeight: "900",
    backgroundColor: colors.teal
  },
  tileTitle: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "900"
  },
  tileMeta: {
    marginTop: 2,
    color: "#fff",
    fontSize: 10,
    fontWeight: "750"
  },
  waterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  metricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  waypoints: {
    gap: 10
  },
  waypoint: {
    minHeight: 72,
    padding: 12,
    borderRadius: 17,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  waypointCopy: {
    flex: 1
  },
  waypointTitle: {
    color: colors.ink,
    fontWeight: "900"
  },
  waypointNote: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700"
  },
  waypointType: {
    color: colors.teal,
    fontWeight: "900"
  }
});
