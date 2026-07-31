import { greet } from "./src/greeter.ts";

const name = process.argv[2] ?? "world";
greet(name);
