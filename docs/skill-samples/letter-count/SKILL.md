---
name: letter-count
description: Counts the letters of a word or phrase exactly. Use it when the user asks how many letters, characters or vowels a word has.
metadata:
  title: Letter Count
  title-zh-CN: 字母计数
  title-zh-TW: 字母計數
  summary: Counts the letters and vowels in a word.
  summary-zh-CN: 统计单词的字母和元音数。
  summary-zh-TW: 統計單詞的字母和母音數。
---

# Letter Count

1. Find the word or phrase the user asks about.
2. Call `run_skill_script` with skill `letter-count`, script `index.js` and data `{"text": "<the word>"}`.
3. Reply in one sentence with the numbers the script returns. Don't count yourself.
