import "server-only";
import { connect, demo } from "@/lib/mongodb";
import type { Records } from "@/types/records";
import Product from "@/models/Product";
import User from "@/models/User";
import Student from "@/models/Student";
import Order from "@/models/Order";
import Contact from "@/models/Contact";
import fs from "node:fs";
import seeds from "@/data/products";
const directory =
  process.env.LEARNORA_TEST === "1" ? ".learnora-test" : ".learnora";
const models = { User, Student, Product, Order, Contact };
type Key = keyof Records;
// Single-process classroom store. No browser can request these files directly.
function load<K extends Key>(key: K): Records[K][] {
  const file = directory + "/" + key + ".json";
  return fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, "utf8"))
    : key === "Product"
      ? (structuredClone(seeds) as Records[K][])
      : [];
}
function save(key: Key, rows: unknown[]) {
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(directory + "/" + key + ".json", JSON.stringify(rows), {
    mode: 0o600,
  });
}
function match<T extends object>(row: T, where: Partial<T>) {
  return Object.keys(where).every(
    (k) => row[k as keyof T] === where[k as keyof T],
  );
}
export async function list<K extends Key>(
  key: K,
  where: Partial<Records[K]> = {},
): Promise<Records[K][]> {
  if (demo) return load(key).filter((x) => match(x, where));
  await connect();
  return JSON.parse(
    JSON.stringify(await models[key].find(where, { _id: 0, __v: 0 }).lean()),
  );
}
export async function add<K extends Key>(key: K, row: Records[K]) {
  if (demo) {
    const rows = load(key);
    if (
      rows.some(
        (x) =>
          x.id === row.id ||
          ("email" in x &&
            key === "User" &&
            "email" in row &&
            x.email === row.email),
      )
    )
      throw Error("Duplicate");
    save(key, [...rows, row]);
  } else {
    await connect();
    await models[key].create(row);
  }
}
export async function change<K extends Key>(
  key: K,
  where: Partial<Records[K]>,
  patch?: Partial<Records[K]>,
) {
  if (demo) {
    const rows = load(key),
      idx = rows.findIndex((x) => match(x, where));
    if (idx < 0) return false;
    if (patch) Object.assign(rows[idx], patch);
    else rows.splice(idx, 1);
    save(key, rows);
    return true;
  }
  await connect();
  return patch
    ? (
        await models[key].updateOne(
          where,
          { $set: patch },
          { runValidators: true },
        )
      ).matchedCount === 1
    : (await models[key].deleteOne(where)).deletedCount === 1;
}
