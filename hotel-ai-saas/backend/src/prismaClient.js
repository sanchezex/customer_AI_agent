// Phase-1 switch: replace Prisma/Postgres with in-memory storage.
// This avoids migration/auth issues and keeps the server functional end-to-end.
//
// For a real production system, restore Prisma + tenant-scoped relations + migrations.

function createInMemoryDb() {
  return {
    conversation: {
      _data: [],
      async create({ data }) {
        const row = { id: cryptoRandomId(), createdAt: new Date(), ...data };
        this._data.push(row);
        return row;
      },
      async count({ where } = {}) {
        return filterRows(this._data, where).length;
      },
      async groupBy({ by, _count }) {
        const map = new Map();
        for (const r of this._data) {
          const k = r[by[0]] ?? null;
          const prev = map.get(k) || 0;
          map.set(k, prev + 1);
        }
        const rows = [];
        for (const [k, cnt] of map.entries()) {
          rows.push({ [by[0]]: k, _count: { _all: cnt } });
        }
        return rows;
      }
    },
    booking: {
      _data: [],
      async create({ data }) {
        const row = { id: cryptoRandomId(), createdAt: new Date(), ...data };
        this._data.push(row);
        return row;
      },
      async findMany({ orderBy, take } = {}) {
        let rows = [...this._data];
        if (orderBy?.createdAt) {
          const dir = orderBy.createdAt === 'desc' ? -1 : 1;
          rows.sort((a, b) => (a.createdAt - b.createdAt) * dir);
        }
        if (typeof take === 'number') rows = rows.slice(0, take);
        return rows;
      }
    },
    lead: {
      _data: [],
      async create({ data }) {
        const row = { id: cryptoRandomId(), createdAt: new Date(), ...data };
        this._data.push(row);
        return row;
      },
      async findMany() {
        return [...this._data];
      }
    }
  };
}

function filterRows(rows, where) {
  if (!where) return rows;
  return rows.filter((r) => {
    for (const [key, val] of Object.entries(where)) {
      if (val && typeof val === 'object' && 'not' in val) {
        if (r[key] === val.not) return false;
        continue;
      }
      if (r[key] !== val) return false;
    }
    return true;
  });
}

function cryptoRandomId() {
  return Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2);
}

let db;
function getPrisma() {
  if (!db) db = createInMemoryDb();
  return db;
}

module.exports = { getPrisma };


