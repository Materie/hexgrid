# HexGrid

A hex map editor built specifically for mapping complex, multi-layer dungeons. It is built for users of Adventur Delux, but might be useful for others too.

## Features implemented
- Dark mode (not good enough)
- Pan + zoom
- Basic layers
- Simple click to add adjacent hex
- Export to file
- Import from file

## Planned features:
- More advanced layer logic (unclear exactly how it will work, needs research, so on hold until then)
- Layer select buttons (to swap the active layer, other layers shown below, probably darkened)
- Edit indivdual hexes (add attributes such as icon, color, description)
- Reset map button (should also remove active save location so the reset cannot override a saved map)
- Undo/redo buttons (going back and forth is very needed since making changes is just a single click)
- Delete item (either with DELETE keyboard or with separate button)
- Ways to make losing your position harder (the player in Adventur Delux has to make moves in that game, but here a single click moves the focus. Two of those in a row, and the user might be entirely lost. We might want to draw their recent path, perhaps something like different color, slowly fading as the path goes farther back in the past. Or something else. We might want to consider a mode where the user needs to click accept for each move.)