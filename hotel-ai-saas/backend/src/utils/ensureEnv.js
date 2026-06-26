function requireEnv(name) {
  const val = process.env[name];
  if (!val || !String(val).trim()) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return val;
}

module.exports = { requireEnv };

