import 'dart:math';

import 'package:flutter/material.dart';

void main() {
  runApp(const SimpleRpgApp());
}

class SimpleRpgApp extends StatelessWidget {
  const SimpleRpgApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Simple RPG',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.green),
        useMaterial3: true,
      ),
      home: const BattleScreen(),
    );
  }
}

class Character {
  Character({
    required this.name,
    required this.maxHp,
    required this.attackMin,
    required this.attackMax,
  }) : hp = maxHp;

  final String name;
  final int maxHp;
  final int attackMin;
  final int attackMax;
  int hp;

  bool get isAlive => hp > 0;

  void reset() {
    hp = maxHp;
  }

  int rollDamage(Random random) {
    return attackMin + random.nextInt(attackMax - attackMin + 1);
  }
}

class BattleScreen extends StatefulWidget {
  const BattleScreen({super.key});

  @override
  State<BattleScreen> createState() => _BattleScreenState();
}

class _BattleScreenState extends State<BattleScreen> {
  final Random _random = Random();
  final Character _hero = Character(
    name: 'Knight',
    maxHp: 45,
    attackMin: 6,
    attackMax: 12,
  );
  final Character _slime = Character(
    name: 'Slime',
    maxHp: 40,
    attackMin: 4,
    attackMax: 10,
  );

  String _log = 'A wild Slime appeared!';
  bool _battleOver = false;

  void _attack() {
    if (_battleOver) return;

    final int heroDamage = _hero.rollDamage(_random);
    setState(() {
      _slime.hp = max(0, _slime.hp - heroDamage);

      _log = '${_hero.name} hits ${_slime.name} for $heroDamage damage.';

      if (!_slime.isAlive) {
        _log += '\n${_slime.name} is defeated. You win!';
        _battleOver = true;
        return;
      }

      final int enemyDamage = _slime.rollDamage(_random);
      _hero.hp = max(0, _hero.hp - enemyDamage);
      _log += '\n${_slime.name} strikes back for $enemyDamage damage.';

      if (!_hero.isAlive) {
        _log += '\n${_hero.name} has fallen. Game over!';
        _battleOver = true;
      }
    });
  }

  void _heal() {
    if (_battleOver) return;

    final int healAmount = 8 + _random.nextInt(5);
    setState(() {
      _hero.hp = min(_hero.maxHp, _hero.hp + healAmount);
      _log = '${_hero.name} heals for $healAmount HP.';

      final int enemyDamage = _slime.rollDamage(_random);
      _hero.hp = max(0, _hero.hp - enemyDamage);
      _log += '\n${_slime.name} attacks for $enemyDamage damage.';

      if (!_hero.isAlive) {
        _log += '\n${_hero.name} has fallen. Game over!';
        _battleOver = true;
      }
    });
  }

  void _restart() {
    setState(() {
      _hero.reset();
      _slime.reset();
      _battleOver = false;
      _log = 'A wild Slime appeared!';
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Simple RPG Battle'),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _CharacterCard(character: _hero, color: Colors.blue.shade100),
            const SizedBox(height: 12),
            _CharacterCard(character: _slime, color: Colors.green.shade100),
            const SizedBox(height: 16),
            Expanded(
              child: Card(
                child: Padding(
                  padding: const EdgeInsets.all(12),
                  child: SingleChildScrollView(
                    child: Text(
                      _log,
                      style: const TextStyle(fontSize: 16),
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: FilledButton(
                    onPressed: _battleOver ? null : _attack,
                    child: const Text('Attack'),
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: FilledButton.tonal(
                    onPressed: _battleOver ? null : _heal,
                    child: const Text('Heal'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            OutlinedButton(
              onPressed: _restart,
              child: const Text('Restart Battle'),
            ),
          ],
        ),
      ),
    );
  }
}

class _CharacterCard extends StatelessWidget {
  const _CharacterCard({required this.character, required this.color});

  final Character character;
  final Color color;

  @override
  Widget build(BuildContext context) {
    final double hpPercent = character.hp / character.maxHp;

    return Card(
      color: color,
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              character.name,
              style: Theme.of(context).textTheme.titleMedium,
            ),
            const SizedBox(height: 8),
            LinearProgressIndicator(value: hpPercent),
            const SizedBox(height: 4),
            Text('HP: ${character.hp}/${character.maxHp}'),
          ],
        ),
      ),
    );
  }
}
