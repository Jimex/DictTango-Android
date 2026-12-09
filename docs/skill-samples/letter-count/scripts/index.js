globalThis.dicttangoSkill = async (data) => {
  const text = typeof data.text === "string" ? data.text.trim() : "";
  if (!text) return { error: "Pass {\"text\": \"...\"}." };
  const letters = [...text].filter((c) => /\p{L}/u.test(c));
  const vowels = letters.filter((c) => /[aeiou]/i.test(c));
  return { result: `"${text}" has ${letters.length} letters, ${vowels.length} of them vowels.` };
};
