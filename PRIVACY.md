# Privacy

Mislayed works on your computer only. It has no account, no server, no telemetry and no crash
reporting, and it never sends your text, your keystrokes or anything else anywhere.

## What it reads, and when

- **The gesture.** The program watches whether the key you chose for the gesture is held and whether
  the mouse wheel is turned. Other keystrokes are not recorded, logged or stored.
- **Text you fix.** When the gesture fires, the program copies your selection through the clipboard,
  converts it on your machine and pastes the result back, then puts back what the clipboard held
  before (unless you or another program copied something else in the meantime). Its own clipboard
  writes are marked so Windows clipboard history and cloud clipboard skip them.
- **Fixing without a selection (2.9 and later).** To fix the text you have just typed, the program
  remembers how many characters you typed and which of them were spaces - never which keys they
  were. This is kept in memory only and is dropped as soon as you click, press Enter, Tab, an arrow
  key or a shortcut, or move to another window or field.
- **Password fields** are never read or changed.

## What it stores

On your computer only, in your user profile:

- `%APPDATA%\Mislayed\settings.ini` - your settings.
- `%APPDATA%\Mislayed\exceptions.txt` - words you told it not to change again.
- `%LOCALAPPDATA%\Mislayed\mislayed.log` - a log with event types and character counts, never the
  text itself, unless you turn on the verbose log in the settings; it is limited to 512 KB.

If you installed Mislayed with `MislayedSetup.exe`, uninstalling removes the program and its
shortcuts. The files above stay unless you tick "Also delete settings and the log file" in the
uninstaller; the box is not ticked by default. If you chose your own installation folder, the log
stays even then, and you can delete it by hand.

If you installed Mislayed from the Microsoft Store, Windows keeps the files the program creates in the
app's private folder and deletes them when you uninstall it. Files left by an earlier
`MislayedSetup.exe` installation are not deleted.

## Network

The program makes no network connections. "Check for updates" opens the releases page in your
browser, only when you click it. You can confirm this with your firewall or Resource Monitor:
blocking the program changes nothing about how it works.

## Problem reports

"Report a problem" in the tray menu opens a window with what the last gesture was given and what it
made of it. Mislayed keeps those two texts in memory only, until the next gesture; they are never
written to disk. You can change or clear every field. Nothing is sent from that window: "Open the
form" opens a Google Form in your browser with the fields filled in, and only if you press Submit
there does the report reach the author (Google stores the answers; its privacy policy applies). The
report also carries the Mislayed version, the Windows version and the list of installed keyboard
layouts. "Copy" puts the same report on the clipboard instead, to send by mail.

## Contact

Questions about privacy: write to andreyka1afonnis@gmail.com or open an issue at https://github.com/Afonnis/Mislayed/issues.
