---
name: spelling-practice
description: Shows the user a spelling test page, where they read each word's meaning and type the word. Use it when the user wants to practise or test their spelling of some words.
metadata:
  title: Spelling Practice
  title-zh-CN: 拼写练习
  title-zh-TW: 拼寫練習
  summary: A spelling test for words you choose. Try “/spelling-practice 6 hard English words”.
  summary-zh-CN: 用你选的单词做拼写测验。试试“/spelling-practice 6 个难拼的英语单词”。
  summary-zh-TW: 用你選的單字做拼寫測驗。試試「/spelling-practice 6 個難拼的英語單字」。
  dicttango-views: html-view
---

# Spelling Practice

Shows a spelling test as an interactive page. The user answers there; you can't see the answers.

## Instructions

Call the `run_skill_script` tool with these exact parameters:

- skill: spelling-practice
- script: index.js
- data: a JSON string with these fields:
  - title: String, optional. A short title, such as "Tricky words".
  - words: List of 4 to 10 objects (at most 20), each with:
    - word: String. The word to spell, correctly spelled.
    - hint: String. Its meaning in a few words, in the user's language. Don't include the word itself.

Then reply with one short sentence wishing the user luck. Don't list the words. If the tool reports
an error, fix the words and call it again.
