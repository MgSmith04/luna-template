import { LunaUnload, Tracer } from "@luna/core";
import { MediaItem, redux } from "@luna/lib";

export const { trace, errSignal } = Tracer("[tWave]");
// You typically will never manually set errSignal. Its handled when trace.err or similar is called
// errSignal!._ = "Example plugin error signal";

trace.msg.log(`Hello ${redux.store.getState().user.meta.profileName} from tWave!`);

// Example plugin settings
export { Settings } from "./Settings";

// Functions in unloads are called when plugin is unloaded.
// Used to clean up resources, even listener dispose etc should be added here
export const unloads = new Set<LunaUnload>();

// Log to console whenever changing page
redux.intercept("page/SET_PAGE_ID", unloads, console.log);

MediaItem.onMediaTransition(unloads, async (mediaItem) => {
    const title = await mediaItem.title();
    trace.msg.log(`Media item transitioned: ${title}`);
});

// my turn?
/* probable steps for the process
* an array in memory with different "intensity" values in each space
* array gets updated frequently with new value from audio stream
* the info from this array is displayed somehow
* 
*/
