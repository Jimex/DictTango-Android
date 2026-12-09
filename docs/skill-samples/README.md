# Sample skills

Skills to import into DictTango's AI Chat (**Tools → Skills → Import a skill**) or to copy when making
your own. Each folder here is the source; the `.zip` next to it is the same folder, ready to import.
How skills work: **Making your own skill** in the user manual (`docs/user-manual/`); pages are described
in `docs/skill-html-views.md`.

| Sample | Shows | Network |
| --- | --- | --- |
| `letter-count` | A script that only returns text: the manual's example. | none |
| `spelling-practice` | An `html-view` page split into HTML, CSS and JavaScript files under `assets/`. | none |
| `place-map` | An `html-view` page like Google AI Edge Gallery's interactive-map: a place on a map you can pan and zoom. | map images from `tile.openstreetmap.org`, listed in `dicttango-html-hosts` |

Try them with their `/` command first, for example `/spelling-practice 6 hard English words` or
`/place-map Kyoto`. Imported skills start switched off: turn them on under **Tools → Skills**.

Notes for pages (`html-view`):

- The data a script returns reaches the page in the URL fragment:
  `JSON.parse(decodeURIComponent(location.hash.slice(1)))`. Put text in with `textContent`, not `innerHTML`.
- Pages are sandboxed: no forms (use buttons and key events), no storage or cookies, no new windows,
  no `fetch` of the page's own files, and no network except the hosts in `dicttango-html-hosts`,
  which never supply scripts. Keep every script in the skill.
- `place-map` uses OpenStreetMap's tile server, which asks for light use and the credit line the page
  shows (https://operations.osmfoundation.org/policies/tiles/).

To rebuild the ZIPs after a change, from this folder:

```bash
python make_zips.py
```
