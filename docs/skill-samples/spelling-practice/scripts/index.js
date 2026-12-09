// Checks the words the model chose and asks the app to show assets/spelling.html with them.
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

globalThis.dicttangoSkill = async (data) => {
  const words = (Array.isArray(data.words) ? data.words : [])
    .map((w) => ({ word: text(w && w.word, 40), hint: text(w && w.hint, 200) }))
    .filter((w) => w.word && w.hint && !w.hint.toLowerCase().includes(w.word.toLowerCase()))
    .slice(0, 20);
  if (words.length < 2) {
    return { error: "Pass {\"words\": [{\"word\": \"...\", \"hint\": \"...\"}]} with at least 2 words, and keep each word out of its hint." };
  }
  const title = text(data.title, 60);
  return {
    result: `Showed a spelling test of ${words.length} words. The user answers on the page.`,
    view: {
      type: "html-view",
      page: "spelling.html",
      title: title || "Spelling practice",
      aspectRatio: 1,
      data: { title, words },
    },
  };
};
