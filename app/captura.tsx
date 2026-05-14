import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { usePesca } from "@/components/AppContext";
import { Chip, colors, PrimaryButton, Screen, SectionTitle, TopBar } from "@/components/ui";
import { images } from "@/data/catalog";

export default function Captura() {
  const router = useRouter();
  const { addCatch, data } = usePesca();
  const today = new Date().toISOString().slice(0, 10);
  const [waterId, setWaterId] = useState("lago-general-carrera");
  const [species, setSpecies] = useState(data.species[0].name);
  const [technique, setTechnique] = useState("Spinning");
  const [scale, setScale] = useState(true);
  const [form, setForm] = useState({
    date: today,
    time: "07:48",
    bait: "Cuchara platinada",
    comment: "Salida temprana. Actividad alta en orilla norte. Picada constante entre 07:30 y 09:00."
  });

  function save() {
    addCatch({
      ...form,
      waterId,
      species,
      technique,
      scale,
      image: images.species[species]
    });
    router.push("/");
  }

  return (
    <Screen>
      <TopBar title="Nueva captura" />
      <Text style={local.subtitle}>Registra los detalles de tu salida</Text>

      <View style={local.entryCard}>
        <FieldLabel icon="map-marker-outline" label="Lugar" />
        <View style={local.chipWrap}>
          {data.waters.slice(0, 5).map((water) => (
            <Chip key={water.id} label={water.name} active={waterId === water.id} onPress={() => setWaterId(water.id)} />
          ))}
        </View>

        <View style={local.row}>
          <Input label="Fecha" value={form.date} onChangeText={(date) => setForm((value) => ({ ...value, date }))} />
          <Input label="Hora" value={form.time} onChangeText={(time) => setForm((value) => ({ ...value, time }))} />
        </View>

        <FieldLabel icon="fish" label="Especie" />
        <View style={local.chipWrap}>
          {data.species.map((item) => (
            <Chip key={item.id} label={item.name} active={species === item.name} onPress={() => setSpecies(item.name)} />
          ))}
        </View>

        <FieldLabel icon="hook" label="Técnica" />
        <View style={local.chipWrap}>
          {["Spinning", "Mosca seca", "Ninfa", "Streamer", "Trolling"].map((item) => (
            <Chip key={item} label={item} active={technique === item} onPress={() => setTechnique(item)} />
          ))}
        </View>

        <Input label="Señuelo / Carnada" value={form.bait} onChangeText={(bait) => setForm((value) => ({ ...value, bait }))} />
        <Input
          label="Notas"
          value={form.comment}
          multiline
          onChangeText={(comment) => setForm((value) => ({ ...value, comment }))}
        />

        <TouchableOpacity style={local.checkLine} onPress={() => setScale((value) => !value)}>
          <MaterialCommunityIcons name={scale ? "checkbox-marked" : "checkbox-blank-outline"} color={colors.teal} size={24} />
          <Text style={local.checkText}>Foto con referencia de escala</Text>
        </TouchableOpacity>

        <SectionTitle title="Fotos" />
        <View style={local.photoRow}>
          {[images.species["Trucha arcoiris"], images.species["Salmon Chinook"], images.waters.generalCarrera].map((src) => (
            <Image key={src} source={{ uri: src }} style={local.photo} />
          ))}
          <TouchableOpacity style={local.addPhoto}>
            <MaterialCommunityIcons name="plus" color={colors.teal} size={32} />
            <Text style={local.addPhotoText}>Agregar</Text>
          </TouchableOpacity>
        </View>

        <View style={local.aiCard}>
          <View style={local.aiHead}>
            <MaterialCommunityIcons name="star-four-points" color={colors.teal} size={24} />
            <Text style={local.aiTitle}>Estimación IA</Text>
            <Text style={local.beta}>Beta</Text>
          </View>
          <View style={local.aiGrid}>
            <AiMetric label="Especie sugerida" value={species} detail="Confianza alta" />
            <AiMetric label="Peso estimado" value="2,80 - 2,95 kg" detail="Basado en referencia" />
          </View>
        </View>

        <PrimaryButton label="Guardar salida" onPress={save} />
      </View>
    </Screen>
  );
}

function FieldLabel({ icon, label }) {
  return (
    <View style={local.fieldLabel}>
      <MaterialCommunityIcons name={icon} color={colors.ink} size={19} />
      <Text style={local.fieldLabelText}>{label}</Text>
    </View>
  );
}

function Input({ label, value, onChangeText, multiline = false }) {
  return (
    <View style={[local.inputWrap, multiline && local.inputTall]}>
      <Text style={local.inputLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        placeholderTextColor={colors.muted}
        style={[local.input, multiline && local.inputMultiline]}
      />
    </View>
  );
}

function AiMetric({ label, value, detail }) {
  return (
    <View style={local.aiMetric}>
      <Text style={local.aiLabel}>{label}</Text>
      <Text style={local.aiValue}>{value}</Text>
      <Text style={local.aiDetail}>{detail}</Text>
    </View>
  );
}

const local = StyleSheet.create({
  subtitle: {
    marginTop: -8,
    color: colors.muted,
    fontSize: 15,
    fontWeight: "700"
  },
  entryCard: {
    marginTop: 18,
    padding: 14,
    borderRadius: 22,
    backgroundColor: "#fff",
    gap: 14
  },
  fieldLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7
  },
  fieldLabelText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "900"
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  row: {
    flexDirection: "row",
    gap: 10
  },
  inputWrap: {
    flex: 1,
    minHeight: 62,
    paddingHorizontal: 12,
    paddingTop: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: "#f8fbfd"
  },
  inputTall: {
    minHeight: 122
  },
  inputLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "800"
  },
  input: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "800",
    paddingVertical: 6
  },
  inputMultiline: {
    minHeight: 82,
    textAlignVertical: "top"
  },
  checkLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  checkText: {
    color: colors.ink,
    fontWeight: "800"
  },
  photoRow: {
    flexDirection: "row",
    gap: 9
  },
  photo: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: colors.tealSoft
  },
  addPhoto: {
    width: 72,
    height: 72,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.teal,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.tealSoft
  },
  addPhotoText: {
    color: colors.teal,
    fontSize: 11,
    fontWeight: "900"
  },
  aiCard: {
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.tealSoft
  },
  aiHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  aiTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900"
  },
  beta: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9,
    color: colors.teal,
    fontSize: 11,
    fontWeight: "900",
    backgroundColor: "#fff"
  },
  aiGrid: {
    marginTop: 12,
    flexDirection: "row",
    gap: 10
  },
  aiMetric: {
    flex: 1
  },
  aiLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "800"
  },
  aiValue: {
    marginTop: 3,
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900"
  },
  aiDetail: {
    marginTop: 2,
    color: colors.ink2,
    fontSize: 11,
    fontWeight: "700"
  }
});
