---
name: place-map
description: Shows where a place is on an OpenStreetMap map the user can pan and zoom. Use it when the user asks where a city, country, landmark or other place is, or to see it on a map.
metadata:
  title: Place Map
  title-zh-CN: 地点地图
  title-zh-TW: 地點地圖
  summary: Shows a place on a map. Try “/place-map Kyoto”. Loads map images from OpenStreetMap.
  summary-zh-CN: 在地图上显示地点。试试“/place-map 京都”。地图图片从 OpenStreetMap 加载。
  summary-zh-TW: 在地圖上顯示地點。試試「/place-map 京都」。地圖圖片從 OpenStreetMap 載入。
  dicttango-views: html-view
  dicttango-html-hosts: tile.openstreetmap.org
---

# Place Map

Shows a place on a map the user can pan and zoom. You give the place's coordinates; the page loads
the map images from OpenStreetMap.

## Instructions

Call the `run_skill_script` tool with these exact parameters:

- skill: place-map
- script: index.js
- data: a JSON string with these fields:
  - place: String. The place's name, as the user would know it.
  - lat: Number. Its latitude in degrees, -85 to 85 (north is positive).
  - lon: Number. Its longitude in degrees, -180 to 180 (east is positive).
  - zoom: Number, optional. 3 for a country, 6 for a region, 11 for a city, 15 for a landmark.
  - note: String, optional. One short line about the place.

Then reply in one or two sentences about where the place is. If you don't know the place's
coordinates, say so instead of guessing.
