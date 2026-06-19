class QueryBuilder {
  private tableName = "";
  private conditions: string[] = [];
  private limitValue: number | null = null;

  from(table: string): this {
    this.tableName = table;
    return this;
  }

  where(condition: string): this {
    this.conditions.push(condition);
    return this;
  }

  limit(n: number): this {
    this.limitValue = n;
    return this;
  }

  build(): string {
    let query = `SELECT * FROM ${this.tableName}`;
    if (this.conditions.length > 0) {
      query += ` WHERE ${this.conditions.join(" AND ")}`;
    }
    if (this.limitValue !== null) {
      query += ` LIMIT ${this.limitValue}`;
    }
    return query;
  }
}

const query = new QueryBuilder()
  .from("users")
  .where("age >= 18")
  .where("active = true")
  .limit(10)
  .build();

console.log(query);
// SELECT * FROM users WHERE age >= 18 AND active = true LIMIT 10
