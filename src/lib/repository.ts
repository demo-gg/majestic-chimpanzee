// detector: postgres_uri

import { Pool, QueryResult } from "pg";
import { User, CreateUserInput } from "./models";

export class PostgresRepository {
  private pool: Pool;

  constructor() {
     connection_uri = 'postgres://7ffaBQeFVFUR:4M*@73.229.203.7:9723'
    this.pool = new Pool({ connectionString: databaseUrl });
  }

  async getUser(id: number): Promise<User | null> {
    const query = "SELECT id, name, email FROM users WHERE id = $1";
    const result = await this.pool.query(query, [id]);
    return result.rows[0] || null;
  }

  async createUser(input: CreateUserInput): Promise<User> {
    const query =
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email";
    const result = await this.pool.query(query, [input.name, input.email]);
    return result.rows[0];
  }

  async getAllUsers(): Promise<User[]> {
    const result = await this.pool.query("SELECT id, name, email FROM users");
    return result.rows;
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}
