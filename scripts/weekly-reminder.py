#!/usr/bin/env python3
"""SessionStart hook: remind the owner to run /weekly if this week's run is missing.

A "week" starts on Saturday. If no report in marketing/seo/reports/ is dated on or
after the most recent Saturday (today, if today is Saturday), print a reminder
as hook JSON: systemMessage for the owner, additionalContext for Claude.
Prints nothing otherwise. Never fails the session.
"""
import datetime
import json
import os
import re
import sys

try:
    root = os.environ.get("CLAUDE_PROJECT_DIR") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    reports = os.path.join(root, "marketing", "seo", "reports")
    today = datetime.date.today()
    last_sat = today - datetime.timedelta(days=(today.weekday() - 5) % 7)

    dates = []
    for name in os.listdir(reports):
        m = re.fullmatch(r"(\d{4}-\d{2}-\d{2})\.md", name)
        if m:
            dates.append(datetime.date.fromisoformat(m.group(1)))

    if not any(d >= last_sat for d in dates):
        latest = max(dates).isoformat() if dates else "none"
        msg = (f"📅 本周 weekly 还没跑（本周从周六 {last_sat.isoformat()} 开始；"
               f"最近一次周报：{latest}）。输入 /weekly 开始。")
        print(json.dumps({
            "systemMessage": msg,
            "hookSpecificOutput": {
                "hookEventName": "SessionStart",
                "additionalContext": (
                    f"Weekly routine reminder: no report in marketing/seo/reports/ dated on or after "
                    f"{last_sat.isoformat()} (latest: {latest}). At the start of your first reply, "
                    f"remind the owner (in Chinese) that this week's /weekly run hasn't happened yet."
                ),
            },
        }, ensure_ascii=False))
except Exception:
    pass
sys.exit(0)
