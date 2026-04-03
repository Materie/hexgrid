import { saveAsJsonFile } from "./saveAsJsonFile"
import { writeToHandle } from "./writeToHandle"

export const saveJsonFile = async (
	data: unknown,
	fileHandle: FileSystemFileHandle | null,
	name = "map.json",
): Promise<FileSystemFileHandle | null> => {
	if (fileHandle) {
		await writeToHandle(fileHandle, data)
		return fileHandle
	}

	return saveAsJsonFile(data, name)
}
