const cooldowns = new Map();

class Cooldowns {
  static check(key, cooldownSeconds) {
    const now = Date.now();
    const cooldownMs = cooldownSeconds * 1000;

    if (cooldowns.has(key)) {
      const expirationTime = cooldowns.get(key) + cooldownMs;
      if (now < expirationTime) {
        return (expirationTime - now) / 1000;
      }
    }

    cooldowns.set(key, now);
    setTimeout(() => cooldowns.delete(key), cooldownMs);
    return 0;
  }
}

module.exports = Cooldowns;
