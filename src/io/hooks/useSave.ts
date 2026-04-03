import { saveAsJsonFile } from "../saveAsJsonFile"
import { writeToHandle } from "../writeToHandle"

export const useSave = <T>(
	data: T,
	handle: FileSystemFileHandle | null,
	setHandle: (h: FileSystemFileHandle | null) => void,
) => {
	return async () => {
		// existing file → save
		if (handle) {
			await writeToHandle(handle, data)
			return
		}

		// first save → Save As
		const newHandle = await saveAsJsonFile(data)
		if (newHandle) setHandle(newHandle)
	}
}
