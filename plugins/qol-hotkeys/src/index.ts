import { LunaUnload, Tracer } from "@luna/core";
import { MediaItem, redux } from "@luna/lib";
import {ActionType} from "@luna/lib";

export const { trace, errSignal } = Tracer("[qol-hotkeys]");
// You typically will never manually set errSignal. Its handled when trace.err or similar is called
// errSignal!._ = "Example plugin error signal";

// trace.msg.log(`Hello ${redux.store.getState().user.meta.profileName} from hotkeys!`);

// Example plugin settings
export { Settings } from "./Settings"; // do I need this right now?

// Functions in unloads are called when plugin is unloaded.
// Used to clean up resources, event listener dispose etc should be added here
export const unloads = new Set<LunaUnload>();

// Log to console whenever changing page
// redux.intercept("page/SET_PAGE_ID", unloads, console.log);

// MediaItem.onMediaTransition(unloads, async (mediaItem) => {
//     const title = await mediaItem.title();
//     trace.msg.log(`Media item transitioned: ${title}`);
// });



// listen for alt + Shift + J to open now playing screen
document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.altKey && event.shiftKey && event.key === 'J') {
        // trace.msg.log('alt + shift + j pressed'); // debugging output


        // now figure out how to make that press the button to pull up / take down the now playing screen

    }
}, true,);


// TODO: keybinds to add
// queue open (alt+shift+q)

