"""Single source for the system version. Every script imports VERSION from here; CI checks package.json files against it."""
import os
VERSION = open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "VERSION")).read().strip()
MINOR = ".".join(VERSION.split(".")[:2])
