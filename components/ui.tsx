import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { usePesca } from "@/components/AppContext";

export const colors = {
  ink: "#083159",
  ink2: "#164268",
  muted: "#66758c",
  line: "#e5edf4",
  paper: "#eef5f9",
  card: "#ffffff",
  teal: "#007f92",
  teal2: "#0aa5a7",
  tealSoft: "#e7f7f6",
  green: "#35c27a",
  amber: "#ffb21a",
  red: "#ef3f4d",
  purple: "#845de0"
};

export const iconMap = {
  index: "home-variant-outline",
  mapa: "map-marker-radius-outline",
  captura: "book-open-variant",
  pronostico: "weather-partly-cloudy",
  perfil: "account-circle-outline",
  admin: "shield-check-outline"
};

export function TabIcon({ name, color, size }) {
  return <MaterialCommunityIcons name={name} color={color} size={size} />;
}

export function Screen({ children, scroll = true, compact = false }) {
  return (
    <SafeAreaView style={styles.safe}>
      {scroll ? (
        <ScrollView
          style={styles.screen}
          contentContainerStyle={[styles.screenContent, compact && styles.compactContent]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.screen, compact && styles.compactContent]}>{children}</View>
      )}
      <Toast />
    </SafeAreaView>
  );
}

export function TopBar({ title = "", map = false }) {
  const { currentUser, notify } = usePesca();
  return (
    <View style={styles.topBar}>
      <TouchableOpacity style={styles.roundIcon} onPress={() => notify("Notificaciones al dia.")}>
        <MaterialCommunityIcons name="bell-outline" color={colors.ink} size={23} />
        <View style={styles.notifyDot} />
      </TouchableOpacity>
      {title ? (
        <Text style={styles.topTitle}>{title}</Text>
      ) : (
        <View style={styles.brand}>
          <View style={styles.logoMark}>
            <MaterialCommunityIcons name="fish" color="#fff" size={30} />
          </View>
          <View>
            <Text style={styles.brandName}>Pesca Dulce</Text>
            <Text style={styles.brandCountry}>CHILE</Text>
          </View>
        </View>
      )}
      <View style={styles.topActions}>
        {map ? (
          <TouchableOpacity style={styles.roundIconSmall}>
            <MaterialCommunityIcons name="layers-outline" color={colors.ink} size={21} />
          </TouchableOpacity>
        ) : null}
        <Avatar user={currentUser} />
      </View>
    </View>
  );
}

export function Avatar({ user, size = 46 }) {
  const initials = user?.avatar || "PD";
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.avatarText, { fontSize: Math.max(13, size * 0.34) }]}>{initials}</Text>
    </View>
  );
}

export function SearchPill({ value = "", onChangeText, placeholder = "Buscar lugares, especies, usuarios..." }) {
  return (
    <View style={styles.searchPill}>
      <MaterialCommunityIcons name="magnify" color={colors.muted} size={25} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={styles.searchInput}
      />
      <MaterialCommunityIcons name="tune-variant" color={colors.ink} size={23} />
    </View>
  );
}

export function SectionTitle({ title, action, onPress }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionText}>{title}</Text>
      {action ? (
        <TouchableOpacity style={styles.sectionAction} onPress={onPress}>
          <Text style={styles.sectionActionText}>{action}</Text>
          <MaterialCommunityIcons name="chevron-right" color={colors.ink} size={19} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export function Chip({ label, icon, active = false, onPress }) {
  return (
    <TouchableOpacity style={[styles.chip, active && styles.chipActive]} onPress={onPress}>
      {icon ? <MaterialCommunityIcons name={icon} color={active ? "#fff" : colors.ink2} size={17} /> : null}
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

export function FeatureWaterCard({ water, onPress, compact = false, featured = false }) {
  return (
    <TouchableOpacity style={[styles.featureCard, compact && styles.featureCardCompact]} onPress={onPress} activeOpacity={0.88}>
      <Image source={{ uri: water.image }} style={StyleSheet.absoluteFillObject} />
      <View style={styles.imageScrim} />
      {featured ? (
        <View style={styles.featureBadge}>
          <MaterialCommunityIcons name="star" color="#fff" size={14} />
          <Text style={styles.featureBadgeText}>Destacado</Text>
        </View>
      ) : null}
      <View style={styles.featureCopy}>
        <Text style={styles.featureTitle} numberOfLines={2}>{water.name}</Text>
        <Text style={styles.featureMeta} numberOfLines={1}>⌖ {water.region}</Text>
      </View>
    </TouchableOpacity>
  );
}

export function CommunityCard({ item, data, onWaterPress, onLike }) {
  const user = data.users.find((candidate) => candidate.id === item.userId);
  const water = data.waters.find((candidate) => candidate.id === item.waterId);
  return (
    <View style={styles.communityCard}>
      <TouchableOpacity style={styles.communityPhoto} onPress={onWaterPress}>
        <Image source={{ uri: item.image }} style={styles.communityImage} />
        <Text style={styles.photoCounter}>1/3</Text>
      </TouchableOpacity>
      <View style={styles.communityCopy}>
        <View style={styles.communityHead}>
          <Avatar user={user} size={34} />
          <View style={styles.communityUser}>
            <Text style={styles.communityUserName} numberOfLines={1}>{user?.name || "Usuario"}</Text>
            <Text style={styles.communityMeta} numberOfLines={1}>Hoy, {item.time} · {water?.name}</Text>
          </View>
          <MaterialCommunityIcons name="dots-vertical" color={colors.ink} size={19} />
        </View>
        <Text style={styles.catchTitle} numberOfLines={1}>{item.species} <Text style={styles.catchSize}>{item.lengthCm} cm</Text></Text>
        <Text style={styles.catchBait} numberOfLines={1}>{item.bait || item.technique}</Text>
        <View style={styles.communityActions}>
          <TouchableOpacity style={styles.inlineAction} onPress={onLike}>
            <MaterialCommunityIcons name="heart" color={colors.red} size={21} />
            <Text style={styles.actionText}>{item.likes.length + 62}</Text>
          </TouchableOpacity>
          <View style={styles.inlineAction}>
            <MaterialCommunityIcons name="message-outline" color={colors.ink} size={21} />
            <Text style={styles.actionText}>{item.comments.length + 8}</Text>
          </View>
          <MaterialCommunityIcons name="bookmark-outline" color={colors.ink} size={21} />
        </View>
      </View>
    </View>
  );
}

export function Metric({ icon, label, value, detail }) {
  return (
    <View style={styles.metricCard}>
      <MaterialCommunityIcons name={icon} color={colors.teal} size={24} />
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
      {detail ? <Text style={styles.metricDetail}>{detail}</Text> : null}
    </View>
  );
}

export function PrimaryButton({ label, icon = "fish", onPress }) {
  return (
    <TouchableOpacity style={styles.primaryButton} onPress={onPress} activeOpacity={0.88}>
      <MaterialCommunityIcons name={icon} color="#fff" size={24} />
      <Text style={styles.primaryText}>{label}</Text>
      <MaterialCommunityIcons name="chevron-right" color="#fff" size={24} />
    </TouchableOpacity>
  );
}

export function HorizontalWaters({ waters, onPressWater, compact = false }) {
  return (
    <FlatList
      horizontal
      data={waters}
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
      renderItem={({ item, index }) => (
        <FeatureWaterCard water={item} compact={compact} featured={index === 0 && !compact} onPress={() => onPressWater(item)} />
      )}
    />
  );
}

export function Toast() {
  const { toast } = usePesca();
  if (!toast) return null;
  return (
    <View style={styles.toast}>
      <Text style={styles.toastText}>{toast}</Text>
    </View>
  );
}

export const tabScreenOptions = {
  headerShown: false,
  tabBarActiveTintColor: colors.teal,
  tabBarInactiveTintColor: colors.muted,
  tabBarStyle: {
    minHeight: 76,
    paddingTop: 8,
    paddingBottom: 12,
    borderTopWidth: 0,
    backgroundColor: "#ffffff",
    shadowColor: "#0d3150",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: -8 },
    elevation: 16
  },
  tabBarLabelStyle: {
    fontSize: 11,
    fontWeight: "800"
  }
};

export function NativeTabs() {
  return (
    <Tabs screenOptions={tabScreenOptions}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, size }) => <TabIcon name={iconMap.index} color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="mapa"
        options={{
          title: "Mapa",
          tabBarIcon: ({ color, size }) => <TabIcon name={iconMap.mapa} color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="captura"
        options={{
          title: "Captura",
          tabBarIcon: ({ color, size }) => <TabIcon name={iconMap.captura} color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="pronostico"
        options={{
          title: "Pronóstico",
          tabBarIcon: ({ color, size }) => <TabIcon name={iconMap.pronostico} color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => <TabIcon name={iconMap.perfil} color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="admin"
        options={{
          title: "Admin",
          href: null,
          tabBarIcon: ({ color, size }) => <TabIcon name={iconMap.admin} color={color} size={size} />
        }}
      />
    </Tabs>
  );
}

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.paper
  },
  screen: {
    flex: 1,
    backgroundColor: colors.paper
  },
  screenContent: {
    paddingHorizontal: 14,
    paddingBottom: 28
  },
  compactContent: {
    paddingHorizontal: 0
  },
  topBar: {
    minHeight: 82,
    paddingTop: 8,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  topTitle: {
    flex: 1,
    textAlign: "center",
    color: colors.ink,
    fontSize: 22,
    fontWeight: "900"
  },
  topActions: {
    minWidth: 54,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 8
  },
  roundIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    shadowColor: "#0d3150",
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4
  },
  roundIconSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff"
  },
  notifyDot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#17c6bf"
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.teal
  },
  avatarText: {
    color: "#fff",
    fontWeight: "900"
  },
  brand: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8
  },
  logoMark: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.teal
  },
  brandName: {
    color: colors.ink,
    fontSize: 22,
    lineHeight: 24,
    fontWeight: "900"
  },
  brandCountry: {
    marginTop: 2,
    color: colors.teal2,
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 2.5
  },
  searchPill: {
    minHeight: 58,
    paddingHorizontal: 17,
    borderRadius: 29,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    shadowColor: "#0d3150",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3
  },
  searchInput: {
    flex: 1,
    color: colors.ink,
    fontSize: 14,
    fontWeight: "650"
  },
  sectionTitle: {
    marginTop: 22,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10
  },
  sectionText: {
    color: colors.ink,
    fontSize: 19,
    lineHeight: 22,
    fontWeight: "900"
  },
  sectionAction: {
    flexDirection: "row",
    alignItems: "center"
  },
  sectionActionText: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "800"
  },
  chip: {
    minHeight: 42,
    paddingHorizontal: 14,
    borderRadius: 15,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "rgba(12,55,89,0.09)",
    flexDirection: "row",
    alignItems: "center",
    gap: 7
  },
  chipActive: {
    borderColor: colors.teal,
    backgroundColor: colors.teal
  },
  chipText: {
    color: colors.ink2,
    fontSize: 13,
    fontWeight: "800"
  },
  chipTextActive: {
    color: "#fff"
  },
  featureCard: {
    width: 166,
    height: 124,
    borderRadius: 13,
    overflow: "hidden",
    backgroundColor: colors.tealSoft
  },
  featureCardCompact: {
    width: 136,
    height: 108
  },
  imageScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(3,19,29,0.28)"
  },
  featureBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "rgba(0,127,146,0.9)",
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },
  featureBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "900"
  },
  featureCopy: {
    flex: 1,
    padding: 12,
    justifyContent: "flex-end"
  },
  featureTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "900",
    lineHeight: 18
  },
  featureMeta: {
    marginTop: 4,
    color: "#fff",
    fontSize: 12,
    fontWeight: "800"
  },
  communityCard: {
    minHeight: 144,
    padding: 9,
    borderRadius: 18,
    backgroundColor: "#fff",
    flexDirection: "row",
    gap: 10,
    shadowColor: "#0d3150",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3
  },
  communityPhoto: {
    width: "42%",
    borderRadius: 13,
    overflow: "hidden",
    backgroundColor: "#d9edf2"
  },
  communityImage: {
    width: "100%",
    height: "100%"
  },
  photoCounter: {
    position: "absolute",
    top: 6,
    right: 7,
    paddingHorizontal: 7,
    paddingVertical: 3,
    color: "#fff",
    fontSize: 11,
    fontWeight: "900",
    borderRadius: 10,
    backgroundColor: "rgba(0,0,0,0.58)"
  },
  communityCopy: {
    flex: 1,
    minWidth: 0
  },
  communityHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7
  },
  communityUser: {
    flex: 1,
    minWidth: 0
  },
  communityUserName: {
    color: colors.ink,
    fontWeight: "900",
    fontSize: 13
  },
  communityMeta: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "650"
  },
  catchTitle: {
    marginTop: 10,
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900"
  },
  catchSize: {
    color: colors.teal,
    fontSize: 12,
    fontWeight: "900"
  },
  catchBait: {
    marginTop: 3,
    color: colors.ink2,
    fontSize: 13,
    fontWeight: "650"
  },
  communityActions: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 14
  },
  inlineAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },
  actionText: {
    color: colors.ink,
    fontWeight: "800"
  },
  metricCard: {
    flex: 1,
    minWidth: 145,
    padding: 14,
    borderRadius: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "rgba(12,55,89,0.06)"
  },
  metricLabel: {
    marginTop: 8,
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800"
  },
  metricValue: {
    marginTop: 4,
    color: colors.ink,
    fontSize: 21,
    fontWeight: "900"
  },
  metricDetail: {
    marginTop: 3,
    color: colors.ink2,
    fontSize: 12,
    fontWeight: "650"
  },
  primaryButton: {
    minHeight: 56,
    paddingHorizontal: 16,
    borderRadius: 18,
    backgroundColor: colors.teal,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8
  },
  primaryText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "900"
  },
  toast: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 88,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.ink,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 7
  },
  toastText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "800"
  }
});
