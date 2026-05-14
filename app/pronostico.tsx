import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { usePesca } from "@/components/AppContext";
import { Chip, colors, Metric, Screen, SectionTitle, TopBar } from "@/components/ui";
import { recommendationForScore, scoreForHour } from "@/data/calculations";

export default function Pronostico() {
  const { data, selectedWater, selectedWaterId, setSelectedWaterId } = usePesca();
  const [species, setSpecies] = useState("Trucha arcoiris");
  const score = scoreForHour(18, selectedWaterId, species);
  const hours = useMemo(
    () => Array.from({ length: 25 }, (_, hour) => ({ hour, score: scoreForHour(hour, selectedWaterId, species) })),
    [selectedWaterId, species]
  );
  const best = hours.reduce((winner, item) => item.score > winner.score ? item : winner, hours[0]);

  return (
    <Screen>
      <TopBar title="Pronóstico" />
      <View style={local.selector}>
        <Image source={{ uri: selectedWater.image }} style={local.selectorImage} />
        <View style={local.selectorCopy}>
          <Text style={local.selectorTitle}>{selectedWater.name}</Text>
          <Text style={local.selectorMeta}>{selectedWater.region}, Chile</Text>
        </View>
        <MaterialCommunityIcons name="chevron-down" color={colors.ink} size={24} />
      </View>
      <View style={local.chipWrap}>
        {data.waters.slice(0, 4).map((water) => (
          <Chip key={water.id} label={water.name} active={water.id === selectedWaterId} onPress={() => setSelectedWaterId(water.id)} />
        ))}
      </View>
      <View style={local.chipWrap}>
        {data.species.map((item) => (
          <Chip key={item.id} label={item.name} active={species === item.name} onPress={() => setSpecies(item.name)} />
        ))}
      </View>

      <View style={local.scoreCard}>
        <View style={local.scoreRing}>
          <Text style={local.scoreValue}>{score}<Text style={local.scoreMax}>/100</Text></Text>
          <Text style={local.scoreLabel}>BiteScore</Text>
        </View>
        <View style={local.scoreCopy}>
          <Text style={local.scoreTitle}>Buen momento para pescar</Text>
          <Text style={local.scoreText}>{recommendationForScore(score, species, selectedWater)}</Text>
        </View>
      </View>

      <View style={local.hourCard}>
        <View style={local.hourHead}>
          <Text style={local.hourTitle}>Ventanas por hora</Text>
          <Text style={local.hourLegend}>Baja · Media · Alta</Text>
        </View>
        <View style={local.chart}>
          {hours.map((item) => (
            <View
              key={item.hour}
              style={[
                local.bar,
                item.score > 74 ? local.barHigh : item.score > 62 ? local.barMid : null,
                { height: Math.max(18, item.score * 1.05) }
              ]}
            />
          ))}
        </View>
        <View style={local.bestTimes}>
          <Text style={local.bestLabel}>Mejor horario</Text>
          <Text style={local.bestValue}>{String(best.hour).padStart(2, "0")}:00 - {String(best.hour + 2).padStart(2, "0")}:00</Text>
        </View>
      </View>

      <View style={local.metricGrid}>
        <Metric icon="weather-partly-cloudy" label="Clima" value="14°" detail="Parcialmente nublado" />
        <Metric icon="weather-windy" label="Viento" value="9 km/h" detail="SO" />
        <Metric icon="thermometer" label="Agua" value="10,8 °C" detail="Fresca" />
        <Metric icon="gauge" label="Presión" value="1016 hPa" detail="Estable" />
      </View>

      <SectionTitle title="Pronóstico semanal" action="Detalle" />
      <View style={local.weekRow}>
        {["Mié", "Jue", "Vie", "Sáb", "Dom", "Lun", "Mar"].map((day, index) => (
          <View key={day} style={local.dayCard}>
            <Text style={local.dayName}>{day}</Text>
            <Text style={local.dayDate}>{String(index + 7).padStart(2, "0")}</Text>
            <MaterialCommunityIcons name={index === 1 || index === 4 ? "weather-rainy" : "white-balance-sunny"} color={colors.teal} size={24} />
            <Text style={local.dayScore}>{[78, 62, 81, 85, 59, 75, 68][index]}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const local = StyleSheet.create({
  selector: {
    minHeight: 76,
    padding: 10,
    borderRadius: 20,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  selectorImage: {
    width: 56,
    height: 56,
    borderRadius: 16
  },
  selectorCopy: {
    flex: 1
  },
  selectorTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900"
  },
  selectorMeta: {
    color: colors.muted,
    fontWeight: "700"
  },
  chipWrap: {
    marginTop: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  scoreCard: {
    marginTop: 18,
    padding: 16,
    borderRadius: 22,
    backgroundColor: colors.ink,
    flexDirection: "row",
    gap: 16
  },
  scoreRing: {
    width: 118,
    height: 118,
    borderRadius: 59,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 10,
    borderColor: colors.green,
    backgroundColor: "#fff"
  },
  scoreValue: {
    color: colors.ink,
    fontSize: 30,
    fontWeight: "900"
  },
  scoreMax: {
    fontSize: 13
  },
  scoreLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "900"
  },
  scoreCopy: {
    flex: 1,
    justifyContent: "center"
  },
  scoreTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "900"
  },
  scoreText: {
    marginTop: 8,
    color: "#d8f4f2",
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "700"
  },
  hourCard: {
    marginTop: 14,
    padding: 14,
    borderRadius: 20,
    backgroundColor: "#fff"
  },
  hourHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  hourTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "900"
  },
  hourLegend: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "800"
  },
  chart: {
    height: 120,
    marginTop: 16,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4
  },
  bar: {
    flex: 1,
    borderRadius: 6,
    backgroundColor: "#dce7ee"
  },
  barMid: {
    backgroundColor: colors.amber
  },
  barHigh: {
    backgroundColor: colors.green
  },
  bestTimes: {
    marginTop: 14,
    padding: 12,
    borderRadius: 16,
    backgroundColor: colors.tealSoft,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  bestLabel: {
    color: colors.ink,
    fontWeight: "900"
  },
  bestValue: {
    color: colors.teal,
    fontWeight: "900"
  },
  metricGrid: {
    marginTop: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  weekRow: {
    flexDirection: "row",
    gap: 8
  },
  dayCard: {
    flex: 1,
    minHeight: 112,
    paddingVertical: 10,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff"
  },
  dayName: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: "900"
  },
  dayDate: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "800"
  },
  dayScore: {
    color: colors.teal,
    fontWeight: "900"
  }
});
