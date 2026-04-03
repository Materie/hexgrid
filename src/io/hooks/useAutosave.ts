import { useEffect } from "react"
import { saveJsonFile } from "../saveJsonFile"

/**
 * Autosaves after changes, after a file has been saved once.
 * @param version number updated whenever the map changes
 * @param getData function that returns the map data
 * @param saveHandle the file handle to save to (autosave is inactive when null)
 * @param delay How long should we wait after changes before saving?
 */
export const useAutosave = (
	version: number,
	getData: () => unknown,
	saveHandle: FileSystemFileHandle | null,
	delay = 1000,
) => {
	useEffect(() => {
		if (!saveHandle) return

		const id = setTimeout(() => {
			saveJsonFile(getData(), saveHandle)
			console.log("Autosaved data")
		}, delay)

		return () => clearTimeout(id)
	}, [version, getData, saveHandle, delay])
}
