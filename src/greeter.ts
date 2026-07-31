import { createGreeting } from "./greeting";

export function greet(name: string): void {
  console.log(createGreeting(name));
}
