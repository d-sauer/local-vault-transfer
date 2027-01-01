# Local Vault Transfer

Move or copy notes, folders and their attachments into other vaults on the same computer, and keep the community plugins of those vaults up to date from this one.

Two kinds of transfer:

- **Notes**: a note, a folder or a selection goes to one or more vaults at once. It lands in the same folder there if it exists, attachments follow each vault's own attachment setting, and Move leaves nothing behind.
- **Plugins**: copy the plugin code (never its settings) from this vault to others, see which vaults are behind, and optionally clean out plugins they should no longer have.

Desktop only. It reads and writes files in the other vaults you add in its settings, outside the vault it runs in (see [Files outside this vault](#files-outside-this-vault)).

## How to use

1. Under Settings → Local Vault Transfer, add your target vaults with **+**. The list offers every vault Obsidian knows on this computer, or you can paste a path.
2. Right-click a note, a folder or a multi-selection and choose **Transfer to other vaults…**, click the ribbon icon and choose **Transfer current note…**, or run **Transfer current note to other vaults** from the command palette.
3. Tick the vaults to send to, then press **Move** or **Copy**. The vaults are remembered.
   - Keyboard: ↑/↓ move the highlight (styled like the active file in the file explorer), Space toggles, Enter moves, C copies, Esc cancels.
   - **Move** sends the original to the trash once every chosen vault has its copy; nothing is left behind. **Copy** leaves the original in place (tagged, if you set a tag).
4. Optionally turn on **Preview before transfer** on the same screen: you then see every destination, attachment and conflict per vault, plus whether it is a copy or a move, and nothing is written until you confirm with the same button (Enter works there too). The toggle remembers its last state.

### Where a copy goes

For each target vault, in this order:

1. **The same folder, or the closest parent that exists.** A note from `Projects/2026/Q1` goes to `Projects/2026/Q1` if the target has it, else `Projects/2026`, else `Projects`. A folder that exists in the target at the same path is merged into.
2. **The vault's default folder**, set per target in settings (created if missing).
3. **Ask.** You pick a folder (the vault root is first) or type a name to create one. Escape skips that vault.

**Transfer to a folder in another vault…** skips all of this and uses the folder you pick; its preview always shows, with Copy and Move buttons.

A folder keeps its subfolders. Images and other files a note embeds or links to go where the target vault's own "Default location for new attachments" setting says (for example `_System`).

### Settings

- **Target vaults**: each with an optional default folder.
- **Tag to assign**: added to the `tags` property of a copied original and kept out of the copies. Move only trashes a folder when every file in it was copied everywhere.
- **Add source properties**: copies get `source_vault`, `source_path` and `transferred` properties.
- **Overwrite existing files**: if off, existing files in a target are skipped and reported, and the original is left unchanged.

### Transfer plugins to other vaults

Click the ribbon icon and choose **Transfer plugins…**, or run **Transfer plugins to other vaults** from the command palette. Tick plugins (**All** and **None** act on the filtered list) and vaults, then review. Each plugin shows when this vault last got a new release of it (the date its `main.js` was written), and the lists sort **By name** or by **Recently updated**; the choice is remembered. The review has one tab per vault (←/→ switch tabs), each showing what it will copy and remove. The **Copy to …** list says for each plugin whether it is a new install, an upgrade (old → new version), the same version, or a newer version already there, and since when the target vault has its current release. Everything you ticked starts ticked, except a plugin the vault already has in a newer version, which is only downgraded if you tick it. Each list's header toggle ticks or unticks the whole list.

Only `main.js`, `manifest.json` and `styles.css` are copied. A plugin's settings and data (`data.json`) never leave this vault, and the target's list of enabled plugins is not touched: a new plugin arrives turned off, and an upgraded one stays on or off as it was. A vault that is open in another window loads the copied plugins after a reload.

**Clean up target vaults:** turn on **Remove other plugins from target vaults** to also remove plugins from the chosen vaults that are not ticked in your list, for example experiments. Each vault's tab then has a red **Remove from …** list of every plugin that would be removed; untick any you want to keep (this plugin itself is listed but unticked). Plugins you are copying are never removed or reinstalled, so their settings stay. Removed plugins are moved, with their settings, into that vault's `.trash/removed-plugins <date>` folder and dropped from its list of enabled plugins. The option is off every time you open the screen.

### Link to a note from another vault

Run **Copy link to current note for other vaults** from the command palette, then paste into a note in another vault. You get a markdown link, `[Note](obsidian://open?vault=…&file=…)`, that opens the note in this vault. The link uses the vault's name and the note's path, so it stops working if you rename or move either.

## Files outside this vault

Obsidian asks plugins to say when they touch files outside the vault. This plugin does so only in the vaults you add as targets, and only when you start a transfer:

- **Notes**: it writes the copied notes and attachments into each chosen vault and reads its folder list and attachment setting (`.obsidian/app.json`). Move sends the original in this vault to the trash.
- **Plugins**: it reads the plugin list of each chosen vault, writes `main.js`, `manifest.json` and `styles.css` into `.obsidian/plugins/<plugin>/` there, and, only if you turn on clean-up and confirm, moves plugins into that vault's `.trash` and removes their ids from its `community-plugins.json`.
- It also reads Obsidian's own list of known vaults (`obsidian.json` in Obsidian's settings folder) to offer them when you add a target.

Nothing is sent over the network.

## Install

From Obsidian: Settings → Community plugins → Browse, search for "Local Vault Transfer" (once it is listed).

By hand: download `main.js`, `manifest.json` and `styles.css` from the latest [release](https://github.com/d-sauer/local-vault-transfer/releases) into `<your vault>/.obsidian/plugins/local-vault-transfer/`, then enable "Local Vault Transfer" under Settings → Community plugins.

## Build

1. `npm install`
2. `npm run build` (or `npm run dev` to rebuild on every change)
3. Copy or symlink `main.js`, `manifest.json` and `styles.css` into `<your vault>/.obsidian/plugins/local-vault-transfer/`.

`npm run lint` runs Obsidian's official plugin lint rules.

## Release

`npm version <x.y.z>` bumps `manifest.json`, `package.json` and `versions.json`. Push the commit and its tag (`git push --follow-tags`): the release workflow builds the plugin and creates a draft GitHub release with the three files attached. Add notes and publish it.

## Limitations

-   This plugin only works on desktop.
-   Commands work on the open note. Other file types can be transferred from the file menu; they are copied but never replaced with a link.
-   Target vaults are stored as full paths on this computer, so settings synced to another device need their targets added again.
-   Attachments are found by name in the target, so `![[img.png]]` keeps working. Markdown links with a relative path (`![](../img.png)`) are not rewritten.

## Credits

Started as a fork of [Vault Transfer](https://github.com/ImaginaryProgramming/obsidian-vault-transfer) by ImaginaryProgramming, which is no longer maintained. Licensed under the GNU GPL v3, like the original.
