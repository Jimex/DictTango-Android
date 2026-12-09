# DictTango User Manual

English | [简体中文](zh-CN.md) | [繁體中文](zh-TW.md)

This manual is for DictTango 2.5.0.2 for Android. Words in bold are labels you see in the app, and → separates the steps through menus. “Main menu” means the options menu at the top right of the home screen.

## Contents

1. [Getting started](#start)
2. [The home screen](#home)
3. [Adding dictionaries](#add)
4. [Managing dictionaries](#manage)
5. [Dictionary groups](#groups)
6. [Looking up words](#lookup)
7. [Looking up words from other apps](#anywhere)
8. [Reading Mode](#reading)
9. [Full Text Search](#search)
10. [Smart Viewer](#viewer)
11. [Camera Mode](#camera)
12. [Word Book](#wordbook)
13. [Pronunciation](#audio)
14. [AI features](#ai)
15. [Fonts](#fonts)
16. [Appearance](#appearance)
17. [Languages and spelling](#language)
18. [PC Console and FTP](#computer)
19. [File tools](#tools)
20. [Security and privacy](#security)
21. [Backup and moving to a new phone](#backup)
22. [Settings reference](#settings)
23. [Troubleshooting](#troubleshooting)

<a id="start"></a>

## 1. Getting started

### What you need

- Android 10 or later.
- Dictionary files. DictTango reads MDict (`.mdx`, with `.mdd` resource files), ODIX (`.odix`, made from MDict dictionaries, [section 4](#manage)) and TangoDict (`.dc`). It can also use dictionary websites as online dictionaries.
- For LiteRT-LM models only: a 64-bit ARM phone and the 64-bit ARM version of DictTango.

### First start

The first time you open DictTango, setup takes you through four short steps. Use **Back** to go back and **Skip** to keep the defaults. Everything can be changed later in **Settings**.

1. **Language:** the app's language. The rest of setup switches to it at once.
2. **Appearance:** the theme (System, Light or Dark) and the screen orientation.
3. **Looking up words:** the search bar at the bottom or top, results from several dictionaries as a **List** or **Sliding** (sideways or up and down), and **Direct Lookup** and **Minimalist Mode**.
4. **Add your dictionaries:** turn on **Find dictionaries on this device** to scan after the restart. If DictTango can't read your files yet, tap **Allow access** on the **Allow access to files** card. Without it, only dictionaries in DictTango's own folder can be used. The step also sums up your choices, each with an **Edit** button.

Tap **Finish and restart**. The app restarts, then starts scanning if you asked it to.

### Your first lookup

1. Add at least one dictionary ([section 3](#add)).
2. On the home screen, tap **Click here to start word lookup**.
3. Type a word, then tap it in the list.

### Where DictTango keeps files

The app folder is normally `DictTango` in the phone's internal storage.

| Folder | Contents |
|---|---|
| `Dictionaries` | Dictionaries copied or uploaded to the app |
| `AudioResources` | Pronunciation packs |
| `Pictures` | Pictures |
| `UserAssets` | User files and automatic backups |
| `Logs` | App logs |

Dictionaries can also stay in other folders that DictTango has permission to read.

<a id="home"></a>

## 2. The home screen

The home screen has the search box, buttons for the main features and, below them, **Recent Reading**. The main menu leads to every management page, the tools, the settings and the help.

- **More buttons:** tap the last button to show all of them.
- **Arrange the buttons:** show all of them, then tap the gear icon. You can also turn on **Sort home menus by click count**.
- **Change the wallpaper:** long-press the picture at the top of the home screen.
- **Ask about a Photo:** once you have a LiteRT-LM service, its icon also appears on the home screen.
- **Fewer features:** turn on **Minimalist Mode** in **Settings** → **User interface** to hide what isn't related to dictionaries.
- **Skip the home screen:** turn on **Direct Lookup** on the same page.

<a id="add"></a>

## 3. Adding dictionaries

Open **Dictionary List** and tap **Add dictionary**.

| Choice | Use it to |
|---|---|
| **Scan For Dictionaries** | Search the phone's storage for MDX, ODIX and TangoDict files. This can take a while. |
| **Custom Scan For Dictionaries** | Search only the folders you choose. |
| **Add Local Dictionary** | Pick one or more `.mdx`, `.odix` or `.dc` files. |
| **Copy from SD Card** | Copy dictionaries into DictTango's storage. |
| **Add Online Dictionary** | Add a website as a dictionary. |
| **Download Dictionary** | Download dictionary files in the app's browser. |
| **Upload from PC** | Upload through the PC Console ([section 18](#computer)). |

Keep a dictionary's `.mdx`, `.mdd`, CSS, JavaScript and font files together in one folder.

### Scanning

1. Choose one of the two scan options.
2. Wait for the list, then select the dictionaries you want.
3. To make groups from folder names, select **Create group by folder** and choose the **Folder Level**.
4. Tap **Add Dictionary**.

### Online dictionaries

1. Choose **Add Online Dictionary**.
2. Enter a name.
3. Enter the address, with `#KEYWORD#` where the word belongs, for example `https://en.wiktionary.org/wiki/#KEYWORD#`.
4. Save.

An online dictionary opens its pages at the site's normal size. For a site without a mobile layout, turn on **Fit page width** in its settings to open the pages zoomed out to fit the screen. With Android System WebView 157 or later, its entries can then be cut short in List View.

### Downloading

1. Choose **Download Dictionary**.
2. Set the folder and the **Download options**. **Auto extract zip file** unpacks archives for you.
3. Browse to the file and download it. Stay on the page until it finishes.

Download only from sources you trust, and only dictionaries you have the right to use.

### Naming and grouping automatically

**Auto Naming and Grouping Rules**, in the menu of **Dictionary List** and in **Dictionary Settings**, can name dictionaries and put them into groups as they are added.

- A naming rule sets the name. A grouping rule adds the dictionary to groups and creates any that are missing.
- A rule compares the file name, the file path or the dictionary's internal name with your pattern, by containing it, matching exactly or regular expression. Case is ignored.
- For each type of rule, the matching rule with the highest **Priority** that gives a result is used.
- Use the **Test** tab to try a rule, and the **Guide** tab for examples.
- Existing dictionaries change only when you choose **Apply Rules to Existing Dictionaries** and confirm the changes.

| Variable for the output template | Value |
|---|---|
| `${INTERNAL_NAME}` | The name stored in the dictionary |
| `${FILE_NAME}` | The file name with its extension |
| `${FILE_NAME_WITHOUT_EXTENSION}` | The file name without its extension |
| `${PARENT_FOLDER}` | The folder that contains the file |
| `${MATCH_1}`, `${MATCH_2}`… | The parts captured by a regular expression |
| `${RELATIVE_PATH}` | The folders below the scanned folder (custom scan only) |
| `${RELATIVE_FOLDER_1}`, `${RELATIVE_FOLDER_2}`… | Each of those folders (custom scan only) |

In a grouping rule, separate several groups with `|`. Write `$$` for a dollar sign and `$|` for a vertical bar.

<a id="manage"></a>

## 4. Managing dictionaries

In **Dictionary List** you can search, sort, and filter by type or group. Open a dictionary's menu for these actions:

| Action | What it does |
|---|---|
| **Edit Detail** | Changes the dictionary's settings |
| **Dictionary Info** | Shows facts about the file |
| **Add To Group** | Puts it into other groups |
| **Display Font** | Sets fonts for this dictionary only |
| **Linked Resources** | Adds MDD or ZIP files to load missing pictures, sounds and styles from |
| **Search And Replace** | Replaces text in this dictionary's pages as they are shown, without changing the file |
| **Open dictionary folder** | Opens the folder that holds the dictionary file in the App File Explorer, even outside the DictTango folder |
| **Health Checkup** | Checks the dictionary for problems. Not offered for ODIX dictionaries. |
| **Remove dictionary** | Takes it out of the app. The file is not deleted. |

These are under **More actions**:

| Action | What it does |
|---|---|
| **Create Info file** | Saves its setup to a `.info.json` file ([section 21](#backup)) |
| **Add Shortcut** | Puts a shortcut on the phone's home screen |
| **Export Entries** | Saves the dictionary's headwords to a text file, one per line |
| **Convert to ODIX** | Makes an ODIX copy of an MDX dictionary (see below) |
| **Merge Edits into ODIX** | Writes your entry edits into an ODIX dictionary's file (see [Editing entries](#edit-entries)) |

### Editing a dictionary

| Option | Meaning |
|---|---|
| **Icon** | Choose a picture or find one online |
| **Category** | A label for organizing the list. It is not a group. |
| **Zoom** | **Follow global** uses the zoom of all dictionaries. **Its own zoom** gives this dictionary its own, set with − and +. |
| **Fit page width** | Online dictionaries only: open pages zoomed out to fit the screen ([section 3](#add)) |
| **Page language** | The HTML language of entries, such as `en` or `zh-Hans` |
| **Images in dark mode** | Darken or invert pictures |
| **Resize images to fit** | Follow the app setting, allow or don't allow |
| **Run JavaScript** | Turn off to stop this dictionary's scripts |
| **Open images in a new window** | Tap a picture to see it full screen |
| **Picture mode** | For dictionaries made of page images |
| **System colours in dark mode** | Use the system's colours instead of the dictionary's |
| **Contents entry** | The entry that holds the main table of contents |
| **Contents words** | Table of contents words, separated by `\|` |
| **Extra CSS file** | A style file to add to every page |
| **Extra JavaScript file** | A script file to add to every page |
| **CSS Injection** | CSS typed in the app |
| **JS Injection** | JavaScript typed in the app |
| **Ignore spaces in MDict keys** | Whether words such as “in sight” and “insight” are the same |
| **MDict key sort order** | Try another value if words that are in the dictionary can't be found |

### Resources shared by all dictionaries

Use main menu → **Global Linked Resources** to add MDD or ZIP files that every dictionary can use. Packs are tried from top to bottom, and a dictionary's own linked resources come before the global ones.

### ODIX dictionaries (experimental)

ODIX is DictTango's own dictionary format. An ODIX dictionary is one `.odix` file made from an MDX dictionary. It opens and looks words up faster than the MDX, and it can hold a full-text index. You add, group and use it like any other dictionary.

To convert MDX dictionaries:

1. In **Dictionary List**, open an MDX dictionary's menu and choose **More actions** → **Convert to ODIX**. To convert several, select them and choose **Convert to ODIX** in the selection menu. Dictionaries that aren't MDX, or whose file is missing, are left out.
2. Choose the options:
   - **Add a full-text index** makes Full Text Search for whole words much faster. The file is larger and the conversion takes longer.
   - **Pack resources into a ZIP** copies the MDD files and the files beside the dictionary into `<name>.res.zip`. Without it, pictures and sounds keep coming from the MDD files, so keep them. If the dictionary already has its own `<name>.res.zip`, its files are included and the original is kept as `<name>.res.zip.bak`.
   - **Characters to ignore in keys** lists the characters a lookup ignores. With `-`, for example, “e-mail” and “email” find each other. Spaces, periods and accents count unless you type them here. Leave it empty to ignore nothing.
3. Tap **Convert**. The dictionaries are converted one at a time; **Cancel** stops after the current one.
4. Choose **Replace MDX entries** to use the ODIX files in place of the MDX ones, keeping each dictionary's name, groups, order, bookmarks and comments, or **Add as new** to add them as separate dictionaries.

Each `.odix` file is saved next to its MDX, and the MDX files stay on disk. A file of the same name is replaced. Large dictionaries can take a few minutes and a lot of memory. **Dictionary Info** shows the characters an ODIX dictionary ignores in keys.

<a id="edit-entries"></a>

### Editing entries

You can change the entries of any local dictionary (MDX, ODIX or TangoDict) without changing its files. Your edits are kept in the app and show wherever the dictionary is used: lookups, the word list, Full Text Search and the PC Console.

1. Look up the word, tap the dictionary's name above its entry and choose **Edit Entry**.
2. If the word has several entries, tap **Entry** to pick one, or **New entry** to add one. Edited, hidden and added entries are marked.
3. Edit the entry:
   - **Visual** edits the text in place. The dictionary's styles, sounds and links stay.
   - **HTML** edits the entry's source, for anything else.
   - A new entry is written in **Rich text**. Enter its **Headword**; lookups and the word list find it like the dictionary's own entries.
4. Tap **Save**.

**Show original** shows the dictionary's own content, and **Back to my edit** returns to yours. In the menu, **Hide entry** hides the entry from results (**Show entry** brings it back), and **Remove my edits** shows the dictionary's own content again, or deletes an entry you added.

For an ODIX dictionary, **More actions** → **Merge Edits into ODIX** writes its edits into the file, which is rebuilt. The old file is kept as `<name>.odix.bak`, and the merged edits are removed from the app. An edit whose entry has changed is not merged and is kept.

Entry edits are not part of backups yet ([section 21](#backup)).

<a id="groups"></a>

## 5. Dictionary groups

A lookup searches the dictionaries of one group. The lookup screen and the floating window can each use a different group.

Open **Dictionary Group**:

- **Create a group:** tap **New Group** and enter a name.
- **Choose where it is used:** open the group's menu and, under **Use this group for**, tap **Use** beside **Lookup screen** or **Floating window**.
- **Rename, reorder or delete:** use **Rename**, **Reorder** or **Delete group** in the group's menu. The default group can't be deleted.
- **Add dictionaries:** open the group and tap **Add dictionaries**.
- **Change the result order:** drag the dictionaries. Results appear in this order.

Tap a dictionary in a group to set how it appears there:

| Option | Meaning |
|---|---|
| **Start collapsed** | Show only the header until you tap it |
| **Can be collapsed** | Turn off to keep the dictionary always open |
| **Show header** | Show the bar with the dictionary's name |
| **Brief dictionary of this group** | Show short definitions from this dictionary in the word list |
| **Move to top** | Make it the first result |
| **Remove from this group** | Take it out of this group only |

A brief dictionary works best with short entries, such as a concise bilingual dictionary.

<a id="lookup"></a>

## 6. Looking up words

Type in the search box and tap a word. An entry from every dictionary in the group that has the word is shown. An empty search box shows your history. Use the button beside the box to change the group, and the settings button for **Quick Settings** such as spellcheck and base forms.

### List View and Sliding View

- **List View** puts all the entries in one scrolling page. Tap a header to collapse or expand an entry, or swipe up with two fingers to collapse it.
- **Sliding View** shows one dictionary at a time. Some dictionary styles, such as sticky headers, work only in this view.

Switch with the **Content Present Mode** button. In **Settings** → **User interface**, **Sliding View Direction** chooses horizontal or vertical paging. With vertical paging, keep dragging at the top or bottom of an entry and release when the name of the other dictionary appears. If that happens too easily or too late, change **Vertical Paging Sensitivity**.

### Buttons and gestures

| Button | Tap | More |
|---|---|---|
| **Search word** | Return to the search box | Long-press to clear it and see history. Swipe up from it to find in the page. |
| **Dictionary List** | Open the dictionary picker (see below) | Long-press to open the dictionary and group list |
| **Previous dictionary** | Go to the previous dictionary | Long-press for the first one. Swipe up from it to page up, or further to go to the top. |
| **Next dictionary** | Go to the next dictionary | Long-press for the last one. Swipe up from it to page down, or further to go to the bottom. |
| **Pronounce** | Play the word | Long-press to spell it, use TTS or choose the TTS language |
| **Add To Word Book** | Save the word | |
| **Zoom** | Open the zoom panel (see below) | |

The swipe gestures on the previous and next buttons don't work in the floating window. You can choose the buttons shown in **Settings** → **User interface**.

Tap the current dictionary's name at the top for **Pop Out**, **Reading Mode**, **Edit Entry** (local dictionaries, [section 4](#edit-entries)), **Dictionary Info**, **Edit Detail**, **Display Font**, **Linked Resources** and **Full Screenshot**.

### Changing the dictionary or group

The **Dictionary List** button opens a panel from the bottom with the dictionaries of the current group. The one you are reading is marked **On screen**; tap another to go to it. Drag the panel's top edge up or down to change its height, or all the way down to close it. The height is remembered as a share of the screen, so the panel has the same size in the floating window (**Dictionary picker height** in **Settings** → **User interface**).

At the bottom, the group button shows the current group: tap it to choose another. Each group shows its first few dictionaries and how many it has. A **Filter** field appears for groups with more than 6 dictionaries. **Dictionaries** and **Manage groups** open the editors.

### Zoom

The **Zoom** button opens the zoom panel, which also works in the floating window and in Reading Mode.

- **All dictionaries** changes the zoom of every dictionary that doesn't have its own.
- **This dictionary** gives the dictionary on screen a zoom of its own. **Follow global** makes it use the global zoom again.

The panel opens on whichever controls the page you're looking at. Tap the percentage to type an exact value from 50 to 200. The slider moves in 1% steps, and − and + go to the next multiple of 10. You can also set a dictionary's zoom in **Edit Detail**.

### Tap Translate

Tap a word inside an entry to look it up. In **Settings** → **Dictionary Settings**, **Tap-Translate mode** sets a single tap, a double tap or off, and the scope setting below it chooses all dictionaries or only the current one. **Show Tap-Translate results on the lookup screen** replaces the floating window with a lookup on the same screen.

### User comments

Tap the **Edit User Comment** button to write your own note for a word in a dictionary. Notes are also listed in Reading Mode.

### History

Open main menu → **Lookup History** to search, sort or export the history as JSON.

<a id="anywhere"></a>

## 7. Looking up words from other apps

### Text selection menu

Select text in another app and choose a DictTango item from the menu: lookup, Smart Viewer, TTS, Ask AI online or AI word lookup. You can hide the last four in **Settings** → **User interface** → **Text Selection Menu**.

### Floating button

1. Open **Foreground service** and turn on **Enable foreground service**.
2. Under **Floating button**, turn on **Display floating button** and grant permission to display over other apps.
3. Tap the button to open the floating window, or long-press it for the main window.

In the floating window, tap the area outside it to close it, swipe left or right there to resize it, and swipe up or down there to scroll. The back key returns to the previous word.

### Tap Anywhere

Tap Anywhere shows a definition when you select a word in most apps.

1. Open **Settings** → **Tap Anywhere Settings** and turn on **Enable Tap Anywhere**.
2. Turn on DictTango's accessibility service when Android asks. Some phones first need you to allow restricted settings in the app's system info page.
3. Select a word in another app. From the sheet you can open the floating window, the main app or AI word lookup.

| Option | Default | Meaning |
|---|---|---|
| **Bottom Sheet Display Timeout** | 5 seconds | When the sheet closes by itself. 0 keeps it open. |
| **Text length cap for Tap Anywhere detection** | 20 characters | Longer selections are ignored |
| **Disable DictTango In-App detection** | On | Don't react inside DictTango |
| **Disable text input box detection** | On | Don't react in text boxes |

This feature reads the text you select in other apps, so turn it on only if you need it.

<a id="reading"></a>

## 8. Reading Mode

**Reading Mode** is for reading one dictionary like a book. MDict dictionaries are indexed the first time, and Chinese words are then sorted by pinyin.

- **Change dictionary:** use the dictionary list.
- **Move around:** use **Previous entry** and **Next entry**, or search the word list.
- **Side panel:** the **TOC**, **Words**, **Bookmark** and **Comments** tabs. Long-press a bookmark or comment to delete it.
- **Build a table of contents:** long-press a word and choose **Set As Table of Content Entry** or **Add To Table of Content Word list**.
- **Find in page:** tap to search the page, or long-press for a magnifier.
- **Print or Save as PDF:** print the current entry.
- **Full Screen Mode:** hide the bars while reading.
- **Edit Entry:** edit an entry of a TangoDict dictionary. This changes the dictionary, so keep a copy first.
- **Developer Tools:** inspect the page's source and scripts.

The dictionary's menu also has **Rebuild Index**, for when the word list looks wrong, and a switch to picture mode for dictionaries made of page images.

To turn pages by tapping the edges or with the volume keys, turn on **Allow tapping to flip the page** or **Volume Key Page Turn** in **Dictionary Settings**.

<a id="search"></a>

## 9. Full Text Search

Full Text Search finds text inside entries. Online dictionaries are skipped.

1. Open **Full Text Search** and type the text, or pick a recent search.
2. Under **Search in**, choose **One dictionary** or **Dictionary group**.
3. Under **Look in**, choose **Both**, **Headwords** or **Content**.
4. Choose a search mode and the switches you need, then start the search.

| Option | Meaning |
|---|---|
| **Normal** | Finds the text just as typed |
| **Extended** | Also understands `\n`, `\r` and `\t` |
| **Regex** | Takes a regular expression, such as `colou?r` |
| **Whole words only** | Skips matches inside longer words |
| **Match case** | Tells “Polish” from “polish” |
| **Ignore HTML tags** | Searches the text you see, not the page code |

TangoDict dictionaries ignore regex, whole words and match case.

While searching, each dictionary shows its progress and number of matches, and you can stop early to see what was found. Results are grouped by dictionary, with chips to show just one. In an entry, **Next match** moves between highlights, and the previous and next buttons move between results.

Searching one dictionary is much faster than searching a large group.

<a id="viewer"></a>

## 10. Smart Viewer

**Smart Viewer** lets you look words up while you read.

| What you have | How to open it |
|---|---|
| PDF or photo | **Open a file** |
| EPUB | Use Share or Open with in another app and choose DictTango |
| Web page | **Web page**, then enter the address |
| Your own text | **Type text**, or open the text on the clipboard |
| Text or HTML file | Use Share or Open with in another app and choose DictTango |

- Text in photos is recognized after you crop the picture.
- **Find in page** highlights matches.
- The bar at the bottom has **Edit**, **Copy** and **Translate**. Translate lists your installed translator apps and online dictionaries. For a PDF it sends the page you are reading and the next one.
- **Recent** lists what you read. Long-press an item to remove it.

<a id="camera"></a>

## 11. Camera Mode

1. Open main menu → **Toolbox** → **Camera Mode** and allow the camera.
2. Choose the recognition language: English and other Latin-script languages, Chinese, Japanese or Korean.
3. Choose **Word Lookup** or **Text Extraction** as the text processor.
4. Tap the shutter. Long-press it to use a picture from the phone instead.

Extracted text can be edited, copied or sent to a translator app.

<a id="wordbook"></a>

## 12. Word Book

Add words with **Add To Word Book** while you look up, choosing a category and an optional note. In **Word Book** you can search, filter by category and sort. A word's menu has its definition, editing, a picture from the gallery or the web, **Memorised** and deleting.

### Reading words aloud

Tap **Read Words**, then choose the category, order, first word, pause and number of repeats. **Spell it out first** reads the letters before the word. **Use text-to-speech** covers words without a recording. You can also choose a dictionary to show definitions from. The manual pause waits for you to tap next.

### Hangman

Tap **Hangman Game**, choose a category, the audio resource and the number of words, then tap **Play**.

### Import and export

- **Export Words** saves the words shown to a JSON file.
- **Import Words** accepts JSON and TXT. A TXT file has one word per line, optionally followed by a category and a note: `word|category|note`. Create the categories before importing a TXT file.
- **Remove All** deletes the words, so export first.

<a id="audio"></a>

## 13. Pronunciation

### Audio packs

1. Open main menu → **Audio Resource List** and tap **Add audio pack**.
2. Choose an MDD or ZIP file with MP3, WAV or SPX recordings.
3. Put your favorite pack first. Packs are tried from top to bottom, and text-to-speech is used when you have no packs.

If the files in a pack aren't named after the words, use one of these:

- **Lookup key:** the path inside the pack, with `#KEYWORD#` for the word, for example `\sounds\gb_#KEYWORD#.mp3`. Check it with **Test pronunciation**.
- **A mapping file:** an MDX file renamed to `.mddm`, with the same name and folder as the pack. Each entry's content is the audio path. Leave the lookup key empty to use it. The source of such a file looks like this:

```text
girl
\us\us_111.mp3
</>
boy
\us\us_112.mp3
</>
```

### Text-to-speech

In **Settings** → **Dictionary Settings**, set **TTS language**, or turn on **Enable Microsoft Edge TTS** for online voices. Long-press that switch to adjust it. Edge TTS sends the text to Microsoft and uses mobile data.

<a id="ai"></a>

## 14. AI features

### Adding a service

Open **AI Service**, add a service and fill in the fields for its provider.

| Provider | You need | Where it works |
|---|---|---|
| OpenAI API | An API key and model, plus the URL for compatible services such as DeepSeek, OpenRouter, LM Studio or a llama.cpp server | AI Chat, AI Prompts, PC Console |
| **Google AI** | An API key and model | AI Prompts |
| **Local LLM** | A GGUF model file | AI Chat, AI Prompts, PC Console |
| **LiteRT-LM (on device)** | A `.litertlm` model file, such as Gemma 4 | AI Chat, AI Prompts, PC Console, Ask about a Photo |

For the API URL, you can enter just the server, an address ending in `/v1`, or the full address. Leave it empty for OpenAI's own server. Online services may charge you. On-device models keep the data on the phone but use a lot of memory and battery.

To get a model, choose the **LiteRT-LM** or **Local LLM** provider and tap **Download from Hugging Face** under the model file. Search for a model, tap one to see its files and sizes, and tap **Download**. For LiteRT-LM, files whose names include a chip, such as `sm8650` or `mt6993`, are made for that chip’s NPU and may not load; choose one without a chip name. For Local LLM, each file is a quantization: smaller ones use less memory, and **Q4_K_M** (recommended) is a good balance. The list shows models that fit your phone from well-known publishers; change this with **Model size** and **Publishers** in the menu. A model marked **Not supported** won’t run in this version. The download goes on in the background and resumes where it stopped. When it is done, tap **Use**. Models are saved in **UserAssets/Models**. In the menu you can also change the folder, choose the download source (where huggingface.co can’t be reached, hf-mirror.com is used automatically) and add a Hugging Face access token, which gated models such as Gemma 3 need.

### AI Chat

1. Open **AI Chat** from the home screen.
2. Tap the service chip under the message box to choose the service and, for on-device models, the mode. **Chat** sends earlier messages with each question. **Q&A** sends only the new one.
3. Type and tap send. **Prompt templates** puts a saved prompt in the box, and **New chat** starts over.

#### Letting AI use your dictionaries

This works with OpenAI API services and LiteRT-LM models that support tool calling. It doesn't work with GGUF models.

1. Tap **Tools** beside the message box.
2. Turn on **Tool calling** and **Dictionary Tools**.
3. Ask about a word, for example “What does Oxford say about apple?”

Type `@` to pick a dictionary, for example `@Dictionary apple`. That dictionary is then always searched. You can name up to three, and in chat mode ask follow-ups such as “and its plural?”. Questions without a name search the lookup group. A named dictionary can be outside the group. Online dictionaries are never searched.

For online services, tool calling is off until you turn it on, because dictionary entries and names are then sent to the service.

#### Skills

A skill is a ready-made way of doing a task. The model reads a skill's instructions only when your message needs them, so the chat stays quick. Skills need **Tool calling** and **Skills** turned on in **Tools**, and each skill has its own switch under **Skills**.

The built-in **Original Entry Viewer** shows a dictionary's entry in the chat as the dictionary lays it out, with its own styles, fonts and pictures. Try `@Dictionary show the original entry for apple`, or ask without `@`. Only you see the entry: it isn't sent to the AI service. Tap a linked word to open it in the floating window, or a sound icon to hear it.

Type `/` at the start of a message to choose a skill yourself, for example `/dictionary-original-viewer apple` or `/dictionary-original-viewer apple @Dictionary`. Small models often don't choose a skill on their own. With `/`, the app either runs the skill itself or gives the model the skill's instructions straight away.

To add a skill someone else made, tap **Tools → Import a skill** (under **Skills**) and choose its `.zip` file. Read the dialog before you tap **Import**: the skill's instructions are sent to your AI service, and they can ask the model to use your other tools. Imported skills start switched off. Importing a skill with the same name replaces it, and a long press on an imported skill deletes it. Only import skills from people you trust.

#### Making your own skill

A skill is a folder with a `SKILL.md` file and, if it runs code, a `scripts` folder:

```
letter-count/
  SKILL.md
  scripts/
    index.js
```

A skill that shows a page also has an `assets` folder with the page's files (see **Views** below). Put the folder, or what is in it, in a `.zip` file and import it as above. You can also copy the folder into **UserAssets/Skills** on the phone; it appears after the app restarts.

Sample skills to import or copy are in the [skill-samples](../skill-samples/) folder: `letter-count` (the example below), `spelling-practice` (a page) and `place-map` (a page with an OpenStreetMap map).

**SKILL.md** starts with a header between two `---` lines. The rest is the instructions for the model, in Markdown. This skill counts the letters of a word, which language models often get wrong:

```markdown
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
```

| Header field | What it is |
|---|---|
| `name` (required) | The skill's name and its `/` command: lowercase letters, digits, `-` and `.`, up to 64 characters, starting with a letter or digit. Spaces and `_` become `-`. It can't be the name of a built-in skill. |
| `description` (required) | One or two sentences, in English, telling the model what the skill does and when to use it. The model sees only the name and this until it loads the skill, so make it clear when the skill fits. |
| `metadata: title` | The name shown under **Tools → Skills**. Add `title-zh-CN` and `title-zh-TW` for Chinese. |
| `metadata: summary` | The line shown under the title, with `summary-zh-CN` and `summary-zh-TW`. |
| `metadata: dicttango-views` | The views the skill's scripts may show: `dictionary-entry`, `vocabulary-card`, `quiz-card` and `html-view` (see **Views**). |
| `metadata: dicttango-html-hosts` | For `html-view` only: up to 8 websites (host names such as `tile.openstreetmap.org`) that the skill's pages may load pictures, styles, fonts and data from, over https. The import dialog lists them. Pages can't load scripts from them. |
| `metadata: dicttango-mention-triggers` | A list of phrases. When a message names a dictionary with `@` and contains one of them, or starts with the skill's `/` command, the app runs `scripts/index.js` itself with `{"word", "dictionary", "dictionaryId"}`, without asking the model. Use it only for skills whose script takes a word. |

The header is simple YAML: `key: value`, one level of keys under `metadata`, lists with `- item` lines or `[a, b]`, and `|` or `>` for text over several lines.

Write the instructions for the model, not for people. Say which script to call, with exactly which fields in `data`, and how to reply. Keep them short: on-device models have little room. The model calls a script with the `run_skill_script` tool, giving the skill's name, the script's file name and `data`.

**Scripts** are JavaScript files in `scripts`. Their names use letters, digits, `.`, `-` and `_` and end in `.js`; `index.js` is the default. A script sets `globalThis.dicttangoSkill` to a function, which may be `async`. The function gets `data`, the JSON object the model passed, and returns an object:

```javascript
globalThis.dicttangoSkill = async (data) => {
  const text = typeof data.text === "string" ? data.text.trim() : "";
  if (!text) return { error: "Pass {\"text\": \"...\"}." };
  const letters = [...text].filter((c) => /\p{L}/u.test(c));
  const vowels = letters.filter((c) => /[aeiou]/i.test(c));
  return { result: `"${text}" has ${letters.length} letters, ${vowels.length} of them vowels.` };
};
```

- `result`: text for the model. Only the first 1,500 characters are kept.
- `error`: what went wrong. The model is told, so it can tell you or try again.
- `view`: something for the app to show under the reply (below).

Scripts run in a sandbox, apart from the app. A script has no web page (no `document` or `window`), no network (no `fetch`), no files and no access to your dictionaries, and it can't load other files. It has 10 seconds, 32 MB of memory and up to 8 KB of `data`, and nothing is kept between runs. So a script works only with what it is given: checking, tidying and computing.

**Views.** A script doesn't make the chat's HTML. It asks the app to show something by giving a view type and its fields, and the app builds what is shown; for `html-view`, the app shows a page the skill brings, apart from the chat. List each type the skill uses in `dicttango-views`, or the app refuses it.

- `dictionary-entry`: `{"type": "dictionary-entry", "word": "apple", "dictionary": "Oxford"}`. The app looks the word up in the dictionary named (or with `dictionaryId`), or else in the lookup group, and shows the entry under the reply, on the phone and in the PC Console. The model is only told that it was shown, so its reply should be a short sentence.
- `vocabulary-card`: `{"type": "vocabulary-card", "word": "serendipity", "ipa": "ˌserənˈdɪpəti", "pos": "noun", "definitions": {"en": ["..."], "zh": ["..."]}, "examples": [{"text": "...", "translation": "..."}], "synonyms": ["chance"]}`. A word card with a button that adds the word to the **Word Book**. Only `word` and one definition are required.
- `quiz-card`: `{"type": "quiz-card", "title": "...", "questions": [{"kind": "multiple-choice", "prompt": "...", "options": ["...", "..."], "answer": "...", "explanation": "..."}]}`. A quiz of 1 to 10 questions answered in the chat. `kind` is `multiple-choice`, `fill-blank`, `definition` or `synonym`; a `fill-blank` question can list other right answers in `accept`.
- `html-view`: `{"type": "html-view", "page": "page.html", "title": "...", "aspectRatio": 1.25, "data": {...}}`. Shows `assets/page.html` from the skill: an interactive page of its own, such as flip cards, a map or a game. On the phone the reply gets a card with an **Open** button that opens the page; in the PC Console the page shows under the reply. `aspectRatio` is width ÷ height (0.5 to 3; 4/3 if left out). `data` is a JSON object of up to 32 KB, which the page reads with `JSON.parse(decodeURIComponent(location.hash.slice(1)))`.

**Pages** (`html-view`) are the HTML, CSS and JavaScript files, pictures, fonts and sounds in the skill's `assets` folder, at most two folders down and 1 MB each. A page runs apart from the app and the chat. It can't reach your data or the AI service, keep anything between openings, open windows, send forms, or load anything from the internet except from the sites in `dicttango-html-hosts`, and never scripts from them. So bring every script with the skill, use buttons rather than forms, put text in with `textContent`, and pass what the page needs in `data`. The model is only told that the page was shown; it never sees what happens in it.

**The `.zip` file** can hold up to 64 files: 2 MB packed and 4 MB unpacked. `SKILL.md` can be up to 64 KB and each script up to 256 KB. Only `SKILL.md`, the scripts in `scripts`, the page files in `assets`, `LICENSE`, and `.md` and `.txt` notes are kept; anything else is skipped, and the import dialog says how many files were skipped. The notes are for people: the model gets only the instructions in `SKILL.md`.

**Testing.** Import the skill and turn it on. Try it with its `/` command first, which skips the model's choice. Then ask without `/` to check that your description makes the model choose it. If something fails, the model has the script's error and can repeat it to you. After a change, import the skill again and turn it back on.

### AI Prompts

A prompt sends the word or entry you are reading to an AI service.

1. Open **AI Prompt** and add a prompt, or choose **Load built-in AI Prompts** from the menu.
2. Give it a name of letters, digits, `-` or `_`, and choose a service.
3. Set the **Input Source**: what replaces `{INPUT_CONTENT}`, such as your typing, the entry's text or HTML, the dictionary's name or the current word.
4. Set the **Output Target**: the dictionary view, a pop-up, reading aloud or the clipboard.
5. Write the **Prompt Text**, for example `Explain this simply: {INPUT_CONTENT}`, and try it on the **Test** tab.
6. Save, then run it with the AI Prompt button while looking up or reading.

**Store the output in cache** reuses the reply for the same input. An expiry of 0 keeps it until you use **Clear Cached Result**.

**Add to online dictionary**, in a prompt's menu, makes it a dictionary. Add that dictionary to your lookup group if it doesn't appear in results. An online service may then be charged whenever the entry loads.

### Tango Assistant

**Tango Assistant** is built in and needs no key. Choose it as a prompt's service, then select one of its roles: converting between Simplified, Traditional, Taiwan and Hong Kong Chinese, recognizing text in dictionary images, or running JavaScript in a sandbox.

### AI word lookup

**AI Word Lookup** explains a word in its context. Open it from the text selection menu or Tap Anywhere. Turn on **Use API (otherwise, visit the AI website)** to use one of your services. **Smart Context Retrieval** finds the surrounding text.

The answer fills the window. The passage sits in a card near the bottom, with the word highlighted; tap it to expand it. The bottom bar has page up and down, **Answer in** for the language of the answer, and the lookup settings. Changing the language, AI website or AI service asks again at once. **Stop** ends an answer from an AI service.

### Ask AI online

**Ask AI online** opens the website of ChatGPT, Gemini, Claude, ERNIE Bot or DeepSeek. Use the text selection menu, or turn on its floating button in **Foreground service** and long-press that button for your saved questions. You sign in on the website, and its terms apply.

It opens as a sheet, with buttons to switch the website, reload the page and hide the sheet. **Your text** holds the selected or shared text. Below the page, chips show your first three prompts and **All prompts**, where you can search your prompts and change the text before sending. A prompt picked while the page is loading is sent once it has loaded. If the page doesn't load, you can try again or switch to another website.

### Ask about a Photo

1. Add a LiteRT-LM service with a model that can read pictures, such as Gemma 4 E2B or E4B.
2. Open **Ask about a Photo** and set **My language**, **Language to learn** and the **Teacher persona**.
3. Point at something and tap the shutter, or choose a photo. You can type or say a question first.
4. On the word card you can listen, add the word to the Word Book, look it up or ask a follow-up.

The first question can take about a minute while the model loads. AI makes mistakes, so check the word in your dictionaries.

<a id="fonts"></a>

## 15. Fonts

- **For all dictionaries:** main menu → **Global Display Font**.
- **For one dictionary:** its menu → **Display Font**.

Tap **Add font** and choose a system font or TTF, OTF, WOFF or WOFF2 files. Each character uses the first font in the list that has it, so drag to set the order.

| Option | Meaning |
|---|---|
| **Family name** | The name used in CSS |
| **Weight** | The font's weight, 1 to 1000 |
| **Font display** | How text looks while the font loads |
| **Add to page font list** | Turn off to use the font only where the dictionary's CSS names it, for example for phonetics |
| **Load on demand** | Send only the characters each page uses. It turns on by itself when you add a font of 30 MB or more. |
| **Unicode range** | Limit the font to some characters, for example `U+4E00-9FFF` |
| **Extra @font-face properties** | Other CSS properties, each ending with a semicolon |

### Making large fonts smaller

Both tools are in main menu → **Toolbox**.

- **Font Subsetter** makes a font with only the characters you choose by dictionary, text or Unicode range.
- **Font File Splitter** cuts a font into parts. Keep each part at 28 MB or less, so a 62 MB font needs 3 parts.

<a id="appearance"></a>

## 16. Appearance

Open **Settings** → **Dictionary View Color Scheme**.

| Display layout | Look |
|---|---|
| **Original** | Edge-to-edge list with dividers |
| **Page White** | The same on a white page |
| **Clean Linen Book Page** | White cards on a cool grey page |
| **Warm Paper Book Page** | Cream cards on a warm page |

- **Card shadow** appears for the two book page layouts.
- Header and content background colours apply outside dark mode.
- Set **Display Scene** to **Ink Screen** on e-ink devices. Dark mode then doesn't apply.
- **Dark Mode Type for Web View** chooses the system's colours or a color filter. For the filter, adjust **Invert amount** and **HUE rotate angle**. Pictures can be set for each dictionary.

<a id="language"></a>

## 17. Languages and spelling

These are in **Settings** → **Spelling & Language**, unless noted.

### Spellcheck

Spellcheck uses two kinds of dictionary:

- **Hunspell** dictionaries, the `.aff` + `.dic` pairs used by LibreOffice and Firefox for about 100 languages. They know a word's inflected forms, so a correct form such as “Häusern” isn't treated as a misspelling, and they suggest base forms.
- **SymSpell** word lists: TXT or ZIP files with a word and its frequency, separated by a space, on each line. Files over 100,000 lines are skipped.

1. Open **Manage Spellcheck Dictionaries**.
2. Tap the download button at the top (or **Add dictionary**) to download a Hunspell dictionary: choose from 92 dictionaries in about 90 languages, with your own languages first. A downloaded dictionary is checked, added and switched on. An interrupted download continues where it stopped, and each dictionary keeps its own licence. To use files you already have, tap **Add dictionary** and pick the `.dic` file (its `.aff` file of the same name must be in the same folder) or a word list.
3. Turn on **Enable spell check**. Corrections then appear in the word list.

Each dictionary is a card with its kind, file, word count and encoding, and a switch to turn it on or off. Hunspell suggestions come first, then SymSpell's. The dictionaries are asked in list order, and one whose alphabet doesn't fit the word is skipped, so drag the language you look up most to the top by its handle. A card says why a dictionary can't be used, for example when its `.aff` file has been moved.

Tap a card for its details: its files, **Try a word** to check a word against that dictionary alone, with suggestions and the base form, and **Remove from the list**, which keeps the files on your device.

### Base forms

- **Restore English words to base form** finds “go” when “went” has no entry.
- **Restore Japanese words to base form** needs Sudachi dictionary files, which are not included. Put a system dictionary such as `system_core.dic` in a folder and select that folder.
- With **Enable spell check** on, a Hunspell dictionary suggests a word's base form when one of your dictionaries has it, for example Häusern → Haus or домами → дом. This works for every language that has a Hunspell dictionary.

### Word forms

Turn on **Show word forms** (also in the lookup's **Quick Settings**) to see a word's other forms. When the word in the first result has other forms, its row gets a small arrow that opens them under it. For “gave”: **give** (Base form), gave (Past tense), given (Past participle), giving, gives. Irregular forms work too, such as best → good and well, or children → child. Tap a form to look it up.

- **First result only** (on by default) keeps long result lists fast. Turn it off to get the arrow on every result that is an inflected form.
- **Mark forms in your dictionaries** (off by default) ticks the forms that have an entry in the first 10 local dictionaries of the group.

English forms come from data built into DictTango and need no spellcheck dictionary. For other languages, your enabled Hunspell dictionaries give the base form and other forms, without grammatical names.

### Search Text Replacement

**Search Text Replacement** lets you type easy letters for hard ones, for example `aa` for `ā`. To import, use a TXT file with one `input|replacement` pair per line.

### Simplified and Traditional Chinese

In **Settings** → **Dictionary Settings**:

- **Cross Chinese Searching** searches both forms.
- **Combine SC & TC entries** shows exact matches of both forms as one word.
- **User mapping table** takes your own `.dic` file with `simplified|traditional` on each line. Tap **Refresh mapping table** after editing it outside the app.

<a id="computer"></a>

## 18. PC Console and FTP

Both need the phone and the computer on the same network, and both are in **Foreground service**. Turn on **Enable foreground service** first. Some phones also need DictTango allowed to run in the background.

### PC Console

1. Turn on **Enable PC console**.
2. Turn on **Enable Authentication** and set a user name and password. It is off by default.
3. On the computer, open the address shown, such as `http://192.168.0.233:1688`.

**Run as service** keeps the console running after you leave the app.

In the console you can:

- look up words and run full-text searches;
- remove dictionaries, and create and edit groups;
- upload, download, find, rename and delete files in the app folder;
- chat with AI, if allowed.

An uploaded `.mdx` or `.dc` file is added to the dictionary list by itself. The old console stays at `/classic/` for one release.

For AI Chat, turn on **Allow AI Chat in PC Console**. It needs the login, and turns off if you remove the login. It works with OpenAI API services and on-device models, and the API keys stay on the phone. Open the console by the phone's IP address for this. Anyone who logs in can spend your API credit, and using a model on the phone stops a reply in the console.

Skills work there too: type `/` at the start of a message to choose one, and the entries, cards and pages that skills show appear under the reply.

### FTP

1. Turn on **Enable FTP server**.
2. Change the user name and password. Both are `admin` until you do.
3. Connect an FTP client to the address shown. The default port is 2221.

**Set SD card as FTP home directory** shares the phone's storage instead of the app folder. **Readonly mode** prevents changes.

### Staying safe

Both connections are unencrypted. Without a login, anyone on the network can read and delete the files in the app folder through the PC Console. Use them only on networks you trust and turn them off afterwards.

<a id="tools"></a>

## 19. File tools

### MDD Viewer

Open main menu → **Toolbox** → **MDD Viewer**, then open an MDD file. Browse or search it, and tap a file to preview it, open it with another app or use **Save As**.

### App File Explorer

**App File Explorer** on the home screen shows the app folder. Long-press an item to copy, move or delete it. Text files such as CSS and JS open in an editor with syntax highlighting. Deleting is permanent.

<a id="security"></a>

## 20. Security and privacy

Dictionaries are web pages and can run scripts. To limit them:

- **Block network connection** in **Dictionary Settings** stops dictionaries connecting to the internet.
- **Run JavaScript** in a dictionary's settings stops its scripts when turned off.
- **Enable Web Shield** in **Security Settings** checks pages against rules for trackers and malicious scripts. Its rule list has **Download Default Rules** and **Import Rules**.
- **JavaScript Fetch API activity Alert** warns you when a script makes a network request.

These features send data off the phone:

| Feature | What is sent, and where |
|---|---|
| Online dictionaries | The word, to the website |
| Online AI services | Your prompt, and with tools the entries and dictionary names, to the service |
| Ask AI online | What you submit, to the website |
| Microsoft Edge TTS | The text to read, to Microsoft |
| Translate | The text, to the app or website you choose |
| Online picture search | The word, to Google or Baidu image search |

See main menu → **About DictTango** → **Privacy Policy** for the full policy.

<a id="backup"></a>

## 21. Backup and moving to a new phone

Open **Settings** → **Backup and restore**.

A backup holds the dictionary list, groups, bookmarks, comments, Word Book, history, audio, resource and font lists, replacements, naming and grouping rules, and AI services and prompts. It doesn't hold the dictionary, font, audio, picture or model files, the app's settings, API keys, or your entry edits. To keep the edits of an ODIX dictionary, merge them into its file ([section 4](#edit-entries)).

- **Auto Backup** saves a file for each day of the week in `UserAssets`, named `app_data_backup_<weekday>.json`, when the app opens.
- **Export Data** saves a backup where you choose.
- **Import Data** replaces your current data, so export that first.

### Moving everything

1. Use **Export Data** on the old phone.
2. Copy the files to the same paths on the new phone, along with the backup.
3. Install DictTango and use **Import Data**.
4. Enter your API keys again and check the settings.

### Moving a few dictionaries

1. On the old phone, use **Create Info file**. It saves the dictionary's setup, fonts, groups, comments and bookmarks next to it.
2. Copy the dictionary's files and the `.info.json` file.
3. Add the dictionary on the new phone. Its setup is restored.

<a id="settings"></a>

## 22. Settings reference

Open main menu → **Settings**. This lists settings not explained above.

### General

| Setting | Default | Meaning |
|---|---|---|
| **App Language** | System | The language of the app and PC Console |
| **Max Database Size** | 1 GB | Raise it if indexing many dictionaries fills the database. In **App Settings**. |
| **Capture clipboard text** | Off | Offer the clipboard's text when looking up. In **App Settings**. |
| **Clear Dictionary Indexes** | | Delete the Reading Mode indexes |
| **View Log** | | Show the app's log |

### User interface

| Setting | Default | Meaning |
|---|---|---|
| **Landscape mode** | Automatic | The layout for wide screens |
| **Enable dynamic colors** | Off | Take the colours from the phone's wallpaper |
| **Keep screen on** | Off | Stop the screen turning off |
| **UI fallback font** | None | A TTF font for characters the system font lacks |
| **Display recently read dictionaries** | On | Show recent reading on the home screen |
| **Top Bar Background** | Transparent gradient | The lookup screen's top bar |
| **Direct Exit on Back Press** | Off | Leave at once when there is no word to go back to |
| **Pinned the search bar at the top** | Off | Move the search box to the top |
| **Fixed bottom bar** | Off | Keep the bottom bar solid and in place |
| **Dictionary picker height (% of screen)** | 50 | The height of the dictionary picker ([section 6](#lookup)) |
| **Sliding View Animation** | On | Animate horizontal page changes |
| **Sliding View Drag Sensitivity** | 12 | How easily horizontal pages turn |
| **Allow Dictionary Collapsing** | Off | Allow collapsing in the floating window |

### Dictionary Settings

| Setting | Default | Meaning |
|---|---|---|
| **Debug mode** | Off | Show messages from dictionary pages |
| **Online dictionary restriction** | Off | Show online dictionaries only when no word is found |
| **Enable dictionary cache** | On | Cache pictures, fonts and other resources |
| **Clear dictionary cache** | | Use it after changing CSS or other resource files |
| **Preserve tracking in floating window** | On | Let the back key return to the previous word |
| **Exact Word Matching Lookup** | Off | Match exactly, which is faster |
| **Maximum word lookup results** | 15 | Words listed from each dictionary |
| **Exclude space from MDict Stripkey** | Off | Treat “in sight” and “insight” as different words |
| **Number of WebView caches in List View mode** | 6 | More scrolls more smoothly but uses more memory |
| **View entry link in floating window** | Off | Open entry links in the floating window |
| **Line height** | 160 | The line spacing of entries |
| **Number of automatically expanding dictionaries** | 0 | How many entries open after a lookup |
| **Keep Dictionary Collapsed State** | On | Remember collapsing until you leave the lookup screen |
| **Only expand selected dictionary** | Off | Collapse the others |
| **Collapse dictionary content with gesture** | On | Two-finger swipe up to collapse |
| **Page Flipping Touch Area** | Left and right | Where tapping turns the page |
| **Page Flipping Touch Area Percentage** | 10 | The size of that area |
| **Image Auto Resize** | On | Fit unstyled pictures to the screen |
| **Tap to view image** | On | Open a picture when tapped |
| **Size limit for image viewing** | 36 | Smaller pictures don't open |
| **Image Viewer** | In-app | The viewer for pictures |
| **Viewer Maximum Scale** | 20 | The most the viewer zooms |

<a id="troubleshooting"></a>

## 23. Troubleshooting

| Problem | What to try |
|---|---|
| A dictionary doesn't appear in results | Check that it is in the group the screen uses. For the floating window, check that window's group. |
| A word that exists can't be found | Change the dictionary's key sort order, and turn off exact matching. |
| A word the MDX finds isn't found in its ODIX copy | Convert again and type the characters to ignore, such as `-` or a space, in **Characters to ignore in keys**. |
| Pictures, sounds or styles are missing | Keep the MDD and other files beside the MDX, or add them as linked resources. Files outside the dictionary's folder don't load. |
| A changed CSS or JS file has no effect | Clear the dictionary cache. |
| The word list in Reading Mode is wrong | Use Rebuild Index. |
| Some characters show as boxes | Add a font that has them. In the app's own screens, set a fallback font. |
| Sticky headers don't work | Use Sliding View. |
| Lookups are slow | Use a smaller group, collapse online dictionaries and turn on exact matching. |
| Tap Anywhere stopped working | Check that Android's accessibility service is still on. |
| The floating button or console stops | Allow DictTango to run in the background. For the console, also turn on Run as service. |
| The PC Console doesn't open | Check that both devices are on the same network, then use the IP address and port shown. |
| Chrome on Android 17 shows `ERR_TOO_MANY_RETRIES` | On the phone running Chrome, allow Chrome's Local network permission in Android's settings. |
| The console is slow | Keep the phone's screen on, or turn off battery optimization for DictTango. |
| AI Chat doesn't list a service | AI Chat supports OpenAI API, GGUF and LiteRT-LM services, but not Google AI. |
| AI Chat reports an error with tools | The model or server may not support tool calling. Turn it off with Tools. |
| An on-device model doesn't load | Use a smaller model. LiteRT-LM also needs the 64-bit ARM app. |

For more help, open main menu → **Help** → **Github Wiki**, or visit [DictTango on GitHub](https://github.com/Jimex/DictTango-Android). **Release Notes** in the same menu lists what changed.
