import asyncio
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request

import decky

SETTINGS_FILE = os.path.join(decky.DECKY_PLUGIN_SETTINGS_DIR, "settings.json")
NEWS_CACHE_FILE = os.path.join(decky.DECKY_PLUGIN_RUNTIME_DIR, "news_cache.json")
STEAM_NEWS_URL = "https://api.steampowered.com/ISteamNews/GetNewsForApp/v0002/"
NEWS_CACHE_TTL = 15 * 60


class Plugin:
    async def steam_news(self, appids: list[int], count: int = 10) -> list[dict]:
        """Return recent official Steam news for the supplied library apps."""
        safe_appids = []
        for appid in appids if isinstance(appids, list) else []:
            try:
                value = int(appid)
            except (TypeError, ValueError):
                continue
            if value > 0 and value not in safe_appids:
                safe_appids.append(value)
        safe_appids = safe_appids[:32]
        try:
            requested_count = int(count)
        except (TypeError, ValueError):
            requested_count = 10
        safe_count = max(1, min(requested_count, 20))
        return await asyncio.get_running_loop().run_in_executor(
            None, self._get_steam_news, safe_appids, safe_count
        )

    @staticmethod
    def _get_steam_news(appids: list[int], count: int) -> list[dict]:
        if not appids:
            return []
        cache = {}
        try:
            with open(NEWS_CACHE_FILE, "r", encoding="utf-8") as f:
                stored = json.load(f)
            if isinstance(stored, dict):
                cache = stored
        except FileNotFoundError:
            pass
        except Exception as e:
            decky.logger.warning(f"Could not read Steam news cache: {e}")

        now = time.time()
        items = []
        changed = False
        for appid in appids:
            key = str(appid)
            cached = cache.get(key)
            try:
                fetched_at = float(cached.get("fetched_at", 0)) if isinstance(cached, dict) else 0
            except (TypeError, ValueError):
                fetched_at = 0
            if (
                isinstance(cached, dict)
                and now - fetched_at < NEWS_CACHE_TTL
                and isinstance(cached.get("items"), list)
            ):
                for item in cached["items"]:
                    if not isinstance(item, dict) or not item.get("gid") or not item.get("title"):
                        continue
                    try:
                        item_appid = int(item.get("appid", appid))
                    except (TypeError, ValueError):
                        item_appid = appid
                    items.append({**item, "appid": item_appid})
                continue

            params = urllib.parse.urlencode(
                {
                    "appid": appid,
                    "count": count,
                    "maxlength": 500,
                    "format": "json",
                }
            )
            request = urllib.request.Request(
                f"{STEAM_NEWS_URL}?{params}",
                headers={"User-Agent": "X-style Launcher/1.0.10"},
            )
            try:
                with urllib.request.urlopen(request, timeout=8) as response:
                    payload = json.load(response)
                if not isinstance(payload, dict):
                    raise ValueError("Steam news response was not an object")
                appnews = payload.get("appnews")
                news = appnews.get("newsitems", []) if isinstance(appnews, dict) else []
                if not isinstance(news, list):
                    news = []
                normalized = [
                    {**item, "appid": appid}
                    for item in news
                    if isinstance(item, dict) and item.get("gid") and item.get("title")
                ]
                cache[key] = {"fetched_at": now, "items": normalized}
                items.extend(normalized)
                changed = True
            except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, ValueError) as e:
                decky.logger.warning(f"Could not fetch Steam news for app {appid}: {e}")

        if changed:
            try:
                os.makedirs(decky.DECKY_PLUGIN_RUNTIME_DIR, exist_ok=True)
                tmp = NEWS_CACHE_FILE + ".tmp"
                with open(tmp, "w", encoding="utf-8") as f:
                    json.dump(cache, f)
                os.replace(tmp, NEWS_CACHE_FILE)
            except Exception as e:
                decky.logger.warning(f"Could not save Steam news cache: {e}")

        unique = {}
        for item in items:
            gid = str(item.get("gid", ""))
            if gid and gid not in unique:
                unique[gid] = item
        def news_timestamp(item: dict) -> int:
            try:
                return int(item.get("date", 0))
            except (TypeError, ValueError):
                return 0

        return sorted(unique.values(), key=news_timestamp, reverse=True)

    async def get_settings(self) -> dict:
        try:
            with open(SETTINGS_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except FileNotFoundError:
            return {}
        except Exception as e:
            decky.logger.error(f"Could not read settings: {e}")
            return {}

    async def set_settings(self, settings: dict) -> bool:
        try:
            os.makedirs(decky.DECKY_PLUGIN_SETTINGS_DIR, exist_ok=True)
            tmp = SETTINGS_FILE + ".tmp"
            with open(tmp, "w", encoding="utf-8") as f:
                json.dump(settings, f, indent=2)
            os.replace(tmp, SETTINGS_FILE)
            return True
        except Exception as e:
            decky.logger.error(f"Could not save settings: {e}")
            return False

    async def _main(self):
        decky.logger.info("X-style Launcher loaded")

    async def _unload(self):
        decky.logger.info("X-style Launcher unloaded")
