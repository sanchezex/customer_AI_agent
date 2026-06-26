// Tenant identification (phase-1)
//
// We keep it intentionally simple for MVP:
// - Prefer X-Tenant-Id header
// - Fallback to query param tenantId
// - If missing, use a default tenantId (local/dev)
//
// This ensures we can make APIs tenant-aware without breaking existing local usage.

exports.tenantMiddleware = (req, res, next) => {
  const headerTenantId = req.header('X-Tenant-Id');
  const queryTenantId = req.query.tenantId;

  // Phase-1: default tenant for backward compatibility.
  const tenantId = (headerTenantId || queryTenantId || process.env.DEFAULT_TENANT_ID || 'default_tenant').trim();

  req.tenantId = tenantId;
  next();
};

