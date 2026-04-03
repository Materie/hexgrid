import { DEFAULT_FILE_NAME } from "../constants"
import { writeToHandle } from "./writeToHandle"

export const saveAsJsonFile = async (
	data: unknown,
	name: string = DEFAULT_FILE_NAME,
): Promise<FileSystemFileHandle | null> => {
	if (!("showSaveFilePicker" in window)) return null

	const fileHandle = await (window as any).showSaveFilePicker({
		suggestedName: name,
		types: [
			{
				description: "Map files",
				accept: { "application/json": [".json"] },
			},
		],
	})

	await writeToHandle(fileHandle, data)
	return fileHandle
}
