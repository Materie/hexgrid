import type { Hex } from "./Hex"

export interface MapData {
	data: {
		hexes: Hex[]
	}
	handle: FileSystemFileHandle | null
}
