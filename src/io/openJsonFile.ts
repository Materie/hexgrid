export type OpenResult<T> = {
	data: T
	handle: FileSystemFileHandle | null
}

export const openJsonFile = async <
	T = unknown,
>(): Promise<OpenResult<T> | null> => {
	// Modern browsers (Chromium)
	if ("showOpenFilePicker" in window) {
		const [handle] = await (window as any).showOpenFilePicker({
			types: [
				{
					description: "JSON Files",
					accept: { "application/json": [".json"] },
				},
			],
			multiple: false,
		})

		const file = await handle.getFile()
		const text = await file.text()

		return {
			data: JSON.parse(text) as T,
			handle,
		}
	}

	// Fallback (Firefox/Safari)
	return new Promise((resolve) => {
		const input = document.createElement("input")
		input.type = "file"
		input.accept = "application/json"

		input.onchange = () => {
			const file = input.files?.[0]
			if (!file) return resolve(null)

			file.text().then((text) =>
				resolve({
					data: JSON.parse(text) as T,
					handle: null,
				}),
			)
		}

		input.click()
	})
}
