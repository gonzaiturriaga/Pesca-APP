import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { usePesca } from "@/components/AppContext";
import { colors, Metric, Screen, SectionTitle, TopBar } from "@/components/ui";

export default function Admin() {
  const router = useRouter();
  const { data, notify } = usePesca();
  const sensitive = data.waters.filter((water) => water.sensitive);

  return (
    <Screen>
      <TopBar title="Admin" />
      <TouchableOpacity style={local.backButton} onPress={() => router.push("/perfil")}>
        <MaterialCommunityIcons name="chevron-left" color={colors.ink} size={22} />
        <Text style={local.backText}>Volver al perfil</Text>
      </TouchableOpacity>

      <View style={local.summaryGrid}>
        <Metric icon="waves" label="Aguas" value={data.waters.length} detail="Catálogo activo" />
        <Metric icon="fish" label="Capturas" value={data.catches.length} detail="Feed público" />
        <Metric icon="account-group" label="Guías" value={data.guides.length} detail="Asociados" />
        <Metric icon="alert-outline" label="Reportes" value={data.reports.length} detail="Pendientes" />
      </View>

      <SectionTitle title="Zonas sensibles" />
      <View style={local.list}>
        {sensitive.map((water) => (
          <View key={water.id} style={local.row}>
            <View style={local.rowIcon}>
              <MaterialCommunityIcons name="shield-lock-outline" color={colors.teal} size={24} />
            </View>
            <View style={local.rowCopy}>
              <Text style={local.rowTitle}>{water.name}</Text>
              <Text style={local.rowMeta}>{water.region} · {water.difficulty} · no divulgar ubicación exacta</Text>
            </View>
          </View>
        ))}
      </View>

      <SectionTitle title="Acciones rápidas" />
      <View style={local.actionGrid}>
        <AdminAction icon="database-sync-outline" title="Sincronizar mocks" onPress={() => notify("Datos mock sincronizados.")} />
        <AdminAction icon="map-marker-check-outline" title="Validar accesos" onPress={() => notify("Accesos revisados.")} />
        <AdminAction icon="account-tie-outline" title="Revisar guías" onPress={() => notify("Guías al día.")} />
        <AdminAction icon="file-chart-outline" title="Exportar reporte" onPress={() => notify("Reporte preparado.")} />
      </View>
    </Screen>
  );
}

function AdminAction({ icon, title, onPress }) {
  return (
    <TouchableOpacity style={local.action} onPress={onPress}>
      <MaterialCommunityIcons name={icon} color={colors.teal} size={26} />
      <Text style={local.actionText}>{title}</Text>
    </TouchableOpacity>
  );
}

const local = StyleSheet.create({
  backButton: {
    alignSelf: "flex-start",
    minHeight: 42,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },
  backText: {
    color: colors.ink,
    fontWeight: "900"
  },
  summaryGrid: {
    marginTop: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  list: {
    gap: 10
  },
  row: {
    minHeight: 76,
    padding: 12,
    borderRadius: 17,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  rowIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.tealSoft
  },
  rowCopy: {
    flex: 1
  },
  rowTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900"
  },
  rowMeta: {
    marginTop: 3,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "700"
  },
  actionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  action: {
    width: "48%",
    minHeight: 98,
    padding: 14,
    borderRadius: 17,
    backgroundColor: "#fff",
    justifyContent: "space-between"
  },
  actionText: {
    color: colors.ink,
    fontWeight: "900"
  }
});
