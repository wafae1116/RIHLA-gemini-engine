import "dotenv/config";
import chalk from "chalk";
import dotenv from "dotenv";
import readline from "readline";
import { generateGuide } from "./gemini.js";

dotenv.config();

// Header
console.log(chalk.bold.cyan("🏔 RIHLA Gemini Engine started"));
console.log(chalk.gray("────────────────────────────────"));

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question(
    chalk.white("📍 Enter a hiking destination in Morocco: "),
    async (destination) => {
        console.log();
        console.log(chalk.yellow("✨ RIHLA AI is thinking...\n"));

        try {
            const guide = await generateGuide(destination);

            console.log(chalk.green.bold("✅ AI Guide:"));
            console.log(chalk.gray("────────────────────────────────"));
            console.log(guide); // AI output stays clean (important)
        } catch (err) {
            console.error(
                chalk.red.bold("❌ Error:"),
                err.message || err
            );
        } finally {
            rl.close();
        }
    }
);
