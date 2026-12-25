// Morning commute, one worker, and a meeting about a meeting.
// The excuse starts punctual: he really did leave on time.
// Traffic is cast as the minute-taker, not just the delay.
// Office jargon collides with the road for the joke.
// A meeting about the meeting explains the lost time.
// Taking the minutes turns congestion into paperwork.
// Deadpan workplace logic carries the single sentence.
// No wild disaster is needed; bureaucracy did the damage.
// The line stays relatable for anyone stuck in traffic.
// One sentence, one excuse, no extra explanation needed.
// Output is a single line within 140 characters.
// Writes the late-to-work excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I left on time, but my commute held a meeting about the meeting, and traffic took the minutes.";
if (line.length > 140) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
