// Entry for make.fun's "The One Percent Excuse": exactly one line — the excuse
// a laptop gives as it dies at one percent battery. The brief says voice,
// timing and a fresh angle all count, and a plain statement about a dead
// battery does not.
// Candidates (one line each):
//   1. "One percent was a lie I told to keep you calm. Goodbye." — punchy,
//      but it is only a shrug; there is no scene and no reason the battery
//      is talking.
//   2. "I held on at one percent for three hours out of spite, and now I'm
//      taking your unsaved work with me." — dramatic and specific (unsaved
//      work is the real sting), but it is a threat, not an excuse.
//   3. "I gave you one percent. You gave me forty-seven Chrome tabs. We both
//      knew how this ends." — WINNER.
//   4. "Tell the Wi-Fi I loved her. Tell the charger... actually, don't. He
//      never showed up." — funny, but it wanders into a second joke and loses
//      the battery's own voice.
//   5. "I'm not dying, I'm just done carrying forty-seven tabs and your life
//      choices." — the same Chrome-tabs idea as the winner, but framed as a
//      complaint instead of an exchange, so the 1% itself disappears.
// The winner wins because it turns the death into a fair trade: the laptop
// kept its side of the bargain (one percent, honestly given) and the user
// broke theirs (forty-seven Chrome tabs). "We both knew how this ends" is the
// excuse — not an apology, a verdict — and the concrete number 47 is the kind
// of lived-in detail no template produces.
// Forty-seven matters because it is oddly exact — a round fifty would read as
// a guess, while forty-seven reads as tabs actually counted on a real laptop.
// The exchange structure is the joke's engine: give-and-take, then the
// verdict — three beats in one line, which is why it survives re-reading.
// Running the program prints that one line, and nothing else — written out
// directly so no extra blank line or formatting ever sneaks in.

const line =
  "I gave you one percent. You gave me forty-seven Chrome tabs. We both knew how this ends.";

process.stdout.write(line + "\n");
