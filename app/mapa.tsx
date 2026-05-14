import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { projectChile, publicCatches, usePesca } from "@/components/AppContext";
import { Chip, colors, Screen, SearchPill, TopBar } from "@/components/ui";

export default function Mapa() {
  const router = useRouter();
  const { currentUser, data, selectedWater, selectedWaterId, setSelectedWaterId, toggleFavorite, notify } = usePesca();
  const [search, setSearch] = useState("");
  const [layers, setLayers] = useState({ catches: true, guides: true, access: true, private: true });

  const waters = useMemo(() => {
    return data.waters
      .filter((water) => {
        const haystack = [water.name, water.region, water.commune, water.type, ...water.species].join(" ").toLowerCase();
        return haystack.includes(search.toLowerCase());
      })
      .sort((a, b) => b.rating - a.rating);
  }, [data.waters, search]);

  return (
    <Screen scroll={false} compact>
      <View style={local.shell}>
        <View style={local.headerWrap}>
          <TopBar title="Mapa" map />
          <View style={local.searchWrap}>
            <SearchPill value={search} onChangeText={setSearch} placeholder="Buscar agua, región o especie" />
          </View>
          <FlatList
            horizontal
            data={[
              ["waters", "Aguas", "waves"],
              ["catches", "Capturas", "fish"],
              ["guides", "Guías", "account-group-outline"],
              ["access", "Accesos", "car"],
              ["private", "Privados", "lock-outline"]
            ]}
            keyExtractor={(item) => item[0]}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={local.layerList}
            renderItem={({ item, index }) => {
              const key = item[0];
              const active = key === "waters" || layers[key];
              return (
                <Chip
                  label={item[1]}
                  icon={item[2]}
                  active={active}
                  onPress={() => key === "waters" ? null : setLayers((value) => ({ ...value, [key]: !value[key] }))}
                />
              );
            }}
            ItemSeparatorComponent={() => <View style={{ width: 8 }} />}
          />
        </View>

        <View style={local.mapCanvas}>
          <View style={local.mapTint} />
          {waters.map((water) => {
            const point = projectChile(water.lat, water.lng);
            const active = water.id === selectedWaterId;
            return (
              <TouchableOpacity
                key={water.id}
                style={[local.marker, active && local.markerActive, { left: `${point.x}%`, top: `${point.y}%` }]}
                onPress={() => setSelectedWaterId(water.id)}
              >
                <MaterialCommunityIcons name="waves" color="#fff" size={20} />
              </TouchableOpacity>
            );
          })}
          {layers.catches ? publicCatches(data.catches, currentUser).map((item) => {
            const point = projectChile(item.lat, item.lng);
            return (
              <TouchableOpacity
                key={item.id}
                style={[local.smallMarker, local.catchMarker, { left: `${point.x}%`, top: `${point.y}%` }]}
                onPress={() => setSelectedWaterId(item.waterId)}
              >
                <MaterialCommunityIcons name="fish" color="#fff" size={14} />
              </TouchableOpacity>
            );
          }) : null}
          {layers.private && currentUser ? data.waypoints.map((wp) => {
            const point = projectChile(wp.lat, wp.lng);
            return (
              <View key={wp.id} style={[local.smallMarker, local.privateMarker, { left: `${point.x}%`, top: `${point.y}%` }]}>
                <MaterialCommunityIcons name="lock" color="#fff" size={13} />
              </View>
            );
          }) : null}
          <View style={local.floatButtons}>
            <TouchableOpacity style={local.floatButton} onPress={() => notify("Ubicación simulada activada.")}>
              <MaterialCommunityIcons name="navigation-variant-outline" color={colors.ink} size={25} />
            </TouchableOpacity>
            <TouchableOpacity style={local.floatButton} onPress={() => setSelectedWaterId("lago-llanquihue")}>
              <MaterialCommunityIcons name="crosshairs-gps" color={colors.ink} size={25} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={local.sheet}>
          <View style={local.grabber} />
          <View style={local.placeRow}>
            <View style={local.placeImageWrap}>
              <Image source={{ uri: selectedWater.image }} style={local.placeImage} />
              <View style={local.placeBadge}>
                <MaterialCommunityIcons name="star" color="#fff" size={15} />
                <Text style={local.placeBadgeText}>Destacado</Text>
              </View>
            </View>
            <View style={local.placeCopy}>
              <View style={local.placeTitleRow}>
                <Text style={local.placeTitle} numberOfLines={2}>{selectedWater.name}</Text>
                <TouchableOpacity onPress={() => toggleFavorite("favoriteWaters", selectedWater.id)}>
                  <MaterialCommunityIcons
                    name={currentUser?.favoriteWaters.includes(selectedWater.id) ? "heart" : "heart-outline"}
                    color={colors.red}
                    size={30}
                  />
                </TouchableOpacity>
              </View>
              <Text style={local.placeMeta}>{selectedWater.commune}, Región de {selectedWater.region}</Text>
              <View style={local.stats}>
                <Stat icon="fish" value={selectedWater.species.length} label="Especies" />
                <Stat icon="star" value={selectedWater.rating.toFixed(1)} label="Rating" />
                <Stat icon="terrain" value={selectedWater.difficulty} label="Dificultad" />
              </View>
              <View style={local.speciesRow}>
                {selectedWater.species.slice(0, 3).map((item) => <Text key={item} style={local.speciesChip}>{item}</Text>)}
              </View>
            </View>
          </View>
          <TouchableOpacity style={local.primary} onPress={() => router.push("/pronostico")}>
            <Text style={local.primaryText}>Ver pronóstico del lugar</Text>
            <MaterialCommunityIcons name="chevron-right" color="#fff" size={24} />
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  );
}

function Stat({ icon, value, label }) {
  return (
    <View style={local.stat}>
      <MaterialCommunityIcons name={icon} color={colors.ink} size={20} />
      <Text style={local.statValue} numberOfLines={1}>{value}</Text>
      <Text style={local.statLabel} numberOfLines={1}>{label}</Text>
    </View>
  );
}

const local = StyleSheet.create({
  shell: {
    flex: 1
  },
  headerWrap: {
    paddingHorizontal: 14,
    backgroundColor: "rgba(248,252,255,0.96)",
    zIndex: 3
  },
  searchWrap: {
    marginBottom: 10
  },
  layerList: {
    paddingBottom: 12
  },
  mapCanvas: {
    flex: 1,
    minHeight: 360,
    overflow: "hidden",
    backgroundColor: "#d9e8df"
  },
  mapTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,127,146,0.10)"
  },
  marker: {
    position: "absolute",
    width: 42,
    height: 42,
    marginLeft: -21,
    marginTop: -21,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#fff",
    backgroundColor: colors.teal,
    shadowColor: "#08263a",
    shadowOpacity: 0.26,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5
  },
  markerActive: {
    backgroundColor: colors.ink,
    transform: [{ scale: 1.1 }]
  },
  smallMarker: {
    position: "absolute",
    width: 28,
    height: 28,
    marginLeft: -14,
    marginTop: -14,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#fff"
  },
  catchMarker: {
    backgroundColor: colors.purple
  },
  privateMarker: {
    backgroundColor: "#747985"
  },
  floatButtons: {
    position: "absolute",
    right: 18,
    bottom: 250,
    gap: 12
  },
  floatButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    shadowColor: "#0d3150",
    shadowOpacity: 0.14,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6
  },
  sheet: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 18,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "rgba(255,255,255,0.98)",
    shadowColor: "#0d3150",
    shadowOpacity: 0.15,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: -10 },
    elevation: 12
  },
  grabber: {
    width: 64,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#cad4dc",
    alignSelf: "center",
    marginBottom: 16
  },
  placeRow: {
    flexDirection: "row",
    gap: 12
  },
  placeImageWrap: {
    width: "34%",
    height: 144,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: colors.tealSoft
  },
  placeImage: {
    width: "100%",
    height: "100%"
  },
  placeBadge: {
    position: "absolute",
    left: 9,
    bottom: 9,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: colors.teal,
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },
  placeBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "900"
  },
  placeCopy: {
    flex: 1
  },
  placeTitleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6
  },
  placeTitle: {
    flex: 1,
    color: colors.ink,
    fontSize: 22,
    lineHeight: 24,
    fontWeight: "900"
  },
  placeMeta: {
    marginTop: 5,
    color: colors.muted,
    fontWeight: "650"
  },
  stats: {
    marginTop: 10,
    flexDirection: "row"
  },
  stat: {
    flex: 1,
    alignItems: "center",
    borderRightWidth: 1,
    borderColor: colors.line
  },
  statValue: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  statLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: "700"
  },
  speciesRow: {
    marginTop: 9,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6
  },
  speciesChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 11,
    color: colors.ink,
    fontSize: 10,
    fontWeight: "800",
    backgroundColor: "#f8fbfd",
    borderWidth: 1,
    borderColor: "#dbe5ec"
  },
  primary: {
    marginTop: 14,
    minHeight: 52,
    paddingHorizontal: 15,
    borderRadius: 17,
    backgroundColor: colors.teal,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8
  },
  primaryText: {
    color: "#fff",
    fontWeight: "900"
  }
});
