import pg from "pg";

const db = new pg.Pool({
  connectionString: "postgresql://qais@localhost:5432/hospital",
});

export default db;