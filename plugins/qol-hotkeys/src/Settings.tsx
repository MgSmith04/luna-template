import React from "react";

import { LunaSettings, LunaSwitchSetting } from "@luna/ui";
import { trace } from ".";

export const Settings = () => {
	const [checked, setChecked] = React.useState(false);
	const onChange = React.useCallback((_: React.ChangeEvent<HTMLInputElement>, checked?: boolean) => {
		trace.msg.log(`Example switch is now ${checked ? "on" : "off"}`);
		setChecked(checked ?? false);
	}, []);
	return ( null
		// <LunaSettings>
		// 	<LunaSwitchSetting title="now playing" checked={checked} desc="alt + shift + j" onChange={onChange} />
		// </LunaSettings>
	);
};
