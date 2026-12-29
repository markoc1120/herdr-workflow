# Herdr workflow

Five mods for [Herdr App](https://herdr.dev). Take the ones you want.

| Mod | What it does |
| --- | --- |
| `workflow-tabs` | Herdr's tab row, plus commands that toggle the side panels, a full-size diff and one window at a time |
| `confirm-close-pane` | Asks before it closes a pane, and closes the space with its last one |
| `usage-window` | [Agent Usage](https://github.com/senna-lang/herdr-agent-usage) in a window |
| `git-diff` | [Git Diff](https://github.com/stefanoginella/herdr-powertools), where H also goes back from a file's history, and editing a file opens it at the change |
| `file-editor` | Opens the file you edit from Git Diff or Git Panel in [herdr-nvim](https://github.com/ChmaraX/herdr-nvim) |

## Install

With [Curator](https://github.com/markoc1120/herdr-curator), add this repository and choose. Without it, copy the folders you want from `mods/` into `~/.config/herdr-app/mods/`, and the shortcuts you want from `keys.json` into yours.

- `workflow-tabs` replaces the `sheet-tabs` block of your layout: set that block's `mod` to `workflow-tabs`. Its commands open Files, Changes, Git Diff, [Compass](https://github.com/markoc1120/herdr-compass), Usage and Curator, if you have them.
- `usage-window` needs the `agent-usage` mod, with its Linux program saved in that mod's folder as `usagebar-linux`. Curator's README shows how to download it.
- `git-diff` and `file-editor` replace the Power Tools mods with the same names. Git Panel opens mods by those names.
- `file-editor` needs `herdr-nvim`, and opens files on this computer only.

## Upstream files

Three mods extend someone else's. `vendor.sh` fetches those files at pinned commits, and each folder has the original license as `LICENSE-upstream`.
