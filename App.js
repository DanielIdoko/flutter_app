import React, { useMemo, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const HERO = {
  name: "Knight",
  maxHp: 45,
  attackMin: 6,
  attackMax: 12,
};

const SLIME = {
  name: "Slime",
  maxHp: 40,
  attackMin: 4,
  attackMax: 10,
};

function rollDamage(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function CharacterCard({ name, hp, maxHp, tint }) {
  const hpRatio = useMemo(() => Math.max(0, hp / maxHp), [hp, maxHp]);

  return (
    <View style={[styles.card, { backgroundColor: tint }]}>
      <Text style={styles.cardTitle}>{name}</Text>
      <View style={styles.progressTrack}>
        <View style={[styles.progressBar, { width: `${hpRatio * 100}%` }]} />
      </View>
      <Text style={styles.hpText}>
        HP: {hp}/{maxHp}
      </Text>
    </View>
  );
}

export default function App() {
  const [heroHp, setHeroHp] = useState(HERO.maxHp);
  const [slimeHp, setSlimeHp] = useState(SLIME.maxHp);
  const [battleOver, setBattleOver] = useState(false);
  const [log, setLog] = useState("A wild Slime appeared!");

  const attack = () => {
    if (battleOver) return;

    const heroDamage = rollDamage(HERO.attackMin, HERO.attackMax);
    const nextSlimeHp = Math.max(0, slimeHp - heroDamage);
    setSlimeHp(nextSlimeHp);

    let nextLog = `${HERO.name} hits ${SLIME.name} for ${heroDamage} damage.`;

    if (nextSlimeHp <= 0) {
      setBattleOver(true);
      setLog(`${nextLog}\n${SLIME.name} is defeated. You win!`);
      return;
    }

    const slimeDamage = rollDamage(SLIME.attackMin, SLIME.attackMax);
    const nextHeroHp = Math.max(0, heroHp - slimeDamage);
    setHeroHp(nextHeroHp);
    nextLog += `\n${SLIME.name} strikes back for ${slimeDamage} damage.`;

    if (nextHeroHp <= 0) {
      setBattleOver(true);
      nextLog += `\n${HERO.name} has fallen. Game over!`;
    }

    setLog(nextLog);
  };

  const heal = () => {
    if (battleOver) return;

    const healAmount = 8 + Math.floor(Math.random() * 5);
    const healedHeroHp = Math.min(HERO.maxHp, heroHp + healAmount);
    setHeroHp(healedHeroHp);

    let nextLog = `${HERO.name} heals for ${healAmount} HP.`;

    const slimeDamage = rollDamage(SLIME.attackMin, SLIME.attackMax);
    const nextHeroHp = Math.max(0, healedHeroHp - slimeDamage);
    setHeroHp(nextHeroHp);
    nextLog += `\n${SLIME.name} attacks for ${slimeDamage} damage.`;

    if (nextHeroHp <= 0) {
      setBattleOver(true);
      nextLog += `\n${HERO.name} has fallen. Game over!`;
    }

    setLog(nextLog);
  };

  const restart = () => {
    setHeroHp(HERO.maxHp);
    setSlimeHp(SLIME.maxHp);
    setBattleOver(false);
    setLog("A wild Slime appeared!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Simple RPG Battle (React Native)</Text>

      <CharacterCard
        name={HERO.name}
        hp={heroHp}
        maxHp={HERO.maxHp}
        tint="#dbeafe"
      />
      <CharacterCard
        name={SLIME.name}
        hp={slimeHp}
        maxHp={SLIME.maxHp}
        tint="#dcfce7"
      />

      <View style={styles.logCard}>
        <Text style={styles.logText}>{log}</Text>
      </View>

      <View style={styles.row}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.primaryButton,
            (battleOver || pressed) && styles.buttonMuted,
          ]}
          disabled={battleOver}
          onPress={attack}
        >
          <Text style={styles.buttonText}>Attack</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.secondaryButton,
            (battleOver || pressed) && styles.buttonMuted,
          ]}
          disabled={battleOver}
          onPress={heal}
        >
          <Text style={styles.buttonText}>Heal</Text>
        </Pressable>
      </View>

      <Pressable style={[styles.button, styles.restartButton]} onPress={restart}>
        <Text style={styles.buttonText}>Restart Battle</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 16,
    gap: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
  },
  card: {
    borderRadius: 12,
    padding: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: "#e2e8f0",
    overflow: "hidden",
  },
  progressBar: {
    height: 10,
    backgroundColor: "#2563eb",
  },
  hpText: {
    marginTop: 6,
    fontSize: 14,
  },
  logCard: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 12,
  },
  logText: {
    fontSize: 16,
    lineHeight: 22,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  primaryButton: {
    backgroundColor: "#2563eb",
  },
  secondaryButton: {
    backgroundColor: "#0ea5e9",
  },
  restartButton: {
    backgroundColor: "#334155",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "600",
  },
  buttonMuted: {
    opacity: 0.6,
  },
});
