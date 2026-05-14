import React, { createContext, useContext, useMemo, useState } from "react";
import { clone, images, seed } from "@/data/catalog";
import { estimateCatch, mockConditions } from "@/data/calculations";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [data, setData] = useState(() => clone(seed));
  const [selectedWaterId, setSelectedWaterId] = useState("lago-llanquihue");
  const [toast, setToast] = useState("");

  const currentUser = useMemo(
    () => data.users.find((user) => user.id === data.currentUserId) || null,
    [data]
  );

  const selectedWater = useMemo(
    () => data.waters.find((water) => water.id === selectedWaterId) || data.waters[0],
    [data.waters, selectedWaterId]
  );

  const topWaters = useMemo(
    () => [...data.waters].sort((a, b) => b.rating - a.rating).slice(0, 4),
    [data.waters]
  );

  const feedCatches = useMemo(
    () => [...data.catches].sort((a, b) => b.likes.length - a.likes.length),
    [data.catches]
  );

  function notify(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2600);
  }

  function toggleFavorite(field, id) {
    if (!currentUser) return;
    setData((previous) => ({
      ...previous,
      users: previous.users.map((user) => {
        if (user.id !== currentUser.id) return user;
        const list = user[field] || [];
        return {
          ...user,
          [field]: list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
        };
      })
    }));
  }

  function toggleLike(catchId) {
    if (!currentUser) return;
    setData((previous) => ({
      ...previous,
      catches: previous.catches.map((item) => {
        if (item.id !== catchId) return item;
        const likes = item.likes.includes(currentUser.id)
          ? item.likes.filter((id) => id !== currentUser.id)
          : [...item.likes, currentUser.id];
        return { ...item, likes };
      })
    }));
  }

  function addCatch(form) {
    const water = data.waters.find((item) => item.id === form.waterId) || data.waters[0];
    const ai = estimateCatch(form.species, form.scale, data.species);
    const nextCatch = {
      id: `c-${Date.now()}`,
      userId: currentUser?.id || "u-demo",
      waterId: water.id,
      species: form.species,
      date: form.date,
      time: form.time,
      technique: form.technique,
      bait: form.bait,
      comment: form.comment,
      image: form.image || images.species[form.species] || water.image,
      privacy: "water",
      lat: water.lat,
      lng: water.lng,
      lengthCm: ai.lengthCm,
      weightKg: ai.weightKg,
      ai,
      conditions: mockConditions(),
      likes: [],
      comments: []
    };
    setData((previous) => ({ ...previous, catches: [nextCatch, ...previous.catches] }));
    setSelectedWaterId(water.id);
    notify(`Captura guardada: ${ai.species}, ${ai.lengthCm} cm.`);
  }

  const value = {
    data,
    currentUser,
    selectedWater,
    selectedWaterId,
    setSelectedWaterId,
    topWaters,
    feedCatches,
    toast,
    notify,
    toggleFavorite,
    toggleLike,
    addCatch
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function usePesca() {
  const context = useContext(AppContext);
  if (!context) throw new Error("usePesca debe usarse dentro de AppProvider");
  return context;
}

export function publicCatches(catches, user) {
  return catches.filter((item) => item.privacy !== "private" || item.userId === user?.id);
}

export function projectChile(lat, lng) {
  return {
    x: Math.max(6, Math.min(94, ((lng + 76.5) / 10.8) * 100)),
    y: Math.max(6, Math.min(94, ((-17 - lat) / 39.5) * 100))
  };
}

export function profileImage(user) {
  if (!user) return images.waters.llanquihue;
  return images.waters.llanquihue;
}
