/*
 * This app's sound cache. The implementation is shared — see
 * `packages/audio-cache` — and each app owns its own IndexedDB database, so one
 * app's 🗑️ never clears another's sounds while they share localhost in dev.
 *
 * Raise the version whenever a clip is re-recorded under a url it already had:
 * the cache never asks the server again, so a returning visitor would keep the
 * old recording until it does.
 */
import { createAudioCache } from '@sawt/audio-cache'

// 2: the flip clock's English "four" and "five" were recorded again under
// their own names, the first cut having clipped one and caught a sound after
// the other
// 3: the Arabic flip clock's twenties and its minutes ending in ة, recorded
// again under their own names after a first listen
export const {
	idbCount,
	idbClear,
	getAudioBlob,
	ensureCached,
} = createAudioCache('time-audio', 3)
