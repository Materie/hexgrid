import { useEffect } from "react"
import { saveJsonFile } from "../saveJsonFile"
import { useImportMap } from "../../hooks/useImportMap"
import type { Hex } from "../../types/Hex"
import { saveAsJsonFile } from "../saveAsJsonFile"

type Options = {
	getSaveData: () => unknown
	onImport: (data: any) => void
	onClearSelection: () => void
	onDeleteSelection: () => void
	setHexMap: React.Dispatch<React.SetStateAction<Map<string, Hex>>>
	fileHandle: FileSystemFileHandle | null
	setFileHandle: (handle: FileSystemFileHandle | null) => void
}

export const useEditorShortcuts = ({
	getSaveData,
	onImport,
	onClearSelection,
	onDeleteSelection,
	setHexMap,
	fileHandle,
	setFileHandle,
}: Options) => {
	const importMap = useImportMap(setHexMap, setFileHandle)

	useEffect(() => {
		const onKeyDown = async (e: KeyboardEvent) => {
			const ctrl = e.ctrlKey || e.metaKey // mac support

			// -----------------
			// Save + Save As
			// -----------------
			if (ctrl && e.key === "s") {
				e.preventDefault()

				if (e.shiftKey) {
					const newHandle = await saveAsJsonFile(getSaveData(), "map.json")
					if (newHandle) setFileHandle(newHandle)
				} else {
					const newHandle = await saveJsonFile(getSaveData(), fileHandle)
					if (newHandle) setFileHandle(newHandle)
				}
				return
			}

			// -----------------
			// Open / Import
			// -----------------
			if (ctrl && e.key === "o") {
				e.preventDefault()

				importMap()
				return
			}

			// -----------------
			// Clear selection
			// -----------------
			if (e.key === "Escape") {
				onClearSelection()
				return
			}

			// -----------------
			// Delete selection
			// -----------------
			if (e.key === "Delete" || e.key === "Backspace") {
				onDeleteSelection()
				return
			}
		}

		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [
		getSaveData,
		onImport,
		onClearSelection,
		onDeleteSelection,
		fileHandle,
		setFileHandle,
		importMap,
	])
}
