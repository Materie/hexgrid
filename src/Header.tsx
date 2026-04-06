import { styled } from "@linaria/react"
import { useState, type Dispatch, type SetStateAction } from "react"
import { Modal } from "./Modal"
import { ModeSwitchButton } from "./ModeSwitchButton"
import { serializeHexes } from "./io/serializeHexes"
import type { Hex } from "./types/Hex"
import { saveJsonFile } from "./io/saveJsonFile"
import { saveAsJsonFile } from "./io/saveAsJsonFile"
import { DEFAULT_FILE_NAME } from "./constants"
import { useImportMap } from "./hooks/useImportMap"
import { initialHexes } from "./App"

const Wrapper = styled.header`
	position: sticky;
	top: 0;
	left: 0;
	right: 0;
	display: flex;
	justify-content: space-between;
	padding-inline: 40px;
	padding-block: 10px;
	background-color: var(--color-header);
`

const Right = styled.div`
	display: flex;
	align-items: center;
	gap: 20px;
`

const Title = styled.h1`
	margin: 0;
`

const Text = styled.p`
	margin: 0;
`

const Button = styled.button`
	background: transparent;
	border: none;
`

interface Props {
	toggleTheme: () => void
	hexMap: Map<string, Hex>
	setHexMap: Dispatch<SetStateAction<Map<string, Hex>>>
	setSelectedHex: Dispatch<SetStateAction<Hex | null>>
	saveHandle: FileSystemFileHandle | null
	setSaveHandle: (handle: FileSystemFileHandle | null) => void
}

export const Header = ({
	toggleTheme,
	hexMap,
	setHexMap,
	setSelectedHex,
	saveHandle,
	setSaveHandle,
}: Props) => {
	const [resetModalOpen, setResetModalOpen] = useState(false)

	const importMap = useImportMap(setHexMap, setSaveHandle)

	const resetMap = () => {
		setSaveHandle(null)
		setHexMap(new Map(initialHexes))
		setSelectedHex(null)
		setResetModalOpen(false)
	}

	return (
		<>
			<Wrapper>
				<Title>HexGrid</Title>
				<Right>
					<Text onClick={() => setResetModalOpen(true)}>Tilbakestill</Text>
					<Button
						onClick={async () => {
							const newHandle = await saveJsonFile(
								serializeHexes(hexMap),
								saveHandle,
							)
							if (newHandle) setSaveHandle(newHandle)
						}}
					>
						Lagre
					</Button>
					<Button
						onClick={async () => {
							const newHandle = await saveAsJsonFile(
								serializeHexes(hexMap),
								DEFAULT_FILE_NAME,
							)
							/**
							 * Kan sende inn filnavnet brukeren importerte her. Hvis brukeren ikke har importert, men har endret filnavnet i headeren, kan vi også konvertere det til en trygg streng og slenge på .json på slutten. Ellers brukes default, som er 'Hex-kart.json'.
							 */
							if (newHandle) setSaveHandle(newHandle)
						}}
					>
						Lagre som
					</Button>
					<Button onClick={importMap}>Åpne</Button>
					<ModeSwitchButton mode="dark" toggleTheme={toggleTheme} />
				</Right>
			</Wrapper>
			<Modal
				isOpen={resetModalOpen}
				shouldCloseOnEsc
				shouldCloseOnOverlayClick
				onRequestClose={() => setResetModalOpen(false)}
			>
				<button onClick={resetMap}>Lukk</button>
			</Modal>
		</>
	)
}
