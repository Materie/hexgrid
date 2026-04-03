import { openJsonFile } from "../io/openJsonFile"
import type { Hex } from "../types/Hex"

type MapFile = {
	version: number
	hexes: Hex[]
}

export const useImportMap = (
	setHexes: React.Dispatch<React.SetStateAction<Map<string, Hex>>>,
	setSaveHandle: (handle: FileSystemFileHandle | null) => void,
) => {
	return async () => {
		const result = await openJsonFile<MapFile>()

		if (!result) return

		const map = new Map<string, Hex>()
		result.data.hexes.forEach((h) => map.set(`${h.x},${h.y},${h.layer}`, h))

		setHexes(map)
		setSaveHandle(result.handle ?? null)
	}
}
