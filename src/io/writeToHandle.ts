export const writeToHandle = async (handle: any, data: unknown) => {
	const writable = await handle.createWritable()
	await writable.write(JSON.stringify(data, null, 2))
	await writable.close()
}
