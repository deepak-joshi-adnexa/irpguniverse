"""Read literal source data without importing or running the generators."""
import ast
import json
from pathlib import Path

tools = Path("source/tools")
games = []
for statement in ast.parse((tools / "games_data.py").read_text(encoding="utf-8")).body:
    if not isinstance(statement, ast.Expr) or not isinstance(statement.value, ast.Call):
        continue
    call = statement.value
    if not isinstance(call.func, ast.Name) or call.func.id != "add":
        continue
    values = [dict((kw.arg, ast.literal_eval(kw.value)) for kw in arg.keywords)
              if isinstance(arg, ast.Call) and isinstance(arg.func, ast.Name) and arg.func.id == "dict"
              else ast.literal_eval(arg) for arg in call.args]
    games.append(dict(zip(("slug", "name", "genre", "art", "bosses", "build", "endings"), values),
                      **{kw.arg: ast.literal_eval(kw.value) for kw in call.keywords}))
for statement in ast.parse((tools / "build_news.py").read_text(encoding="utf-8")).body:
    if isinstance(statement, ast.Assign) and any(isinstance(target, ast.Name) and target.id == "NEWS"
                                                for target in statement.targets):
        news = ast.literal_eval(statement.value)
        break
else:
    raise ValueError("No NEWS data")
print(json.dumps({"games": games, "news": news}))
