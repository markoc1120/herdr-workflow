// Agent Usage in its own window. A separate mod, so agent-usage stays as its author wrote it.
// vendor.sh copies that mod's files here, because a mod cannot import from another one.
import { div } from "gpui-kit";
import { appHome, closeOverlay, exec, props } from "herdr";
import AgentUsage from "./upstream.js";

export default class UsageWindow extends AgentUsage {
    init(initial, cx) {
        super.init(initial, cx);
        this.handle.focus();
    }

    // The program is a download in agent-usage's folder. It reads the agents' own usage sources, not
    // a browser's saved sessions.
    usagebar(args) {
        this.paths.binary = `${appHome()}/mods/agent-usage/usagebar-linux`;
        const variables = ["USAGEBAR_DISABLE_BROWSER_COOKIES=1", `HERDR_PLUGIN_CONFIG_DIR=${this.paths.configDir}`];
        return exec("env", [...variables, this.paths.binary, ...args]);
    }

    render(cx) {
        return div().size_full().on_key_down((e, cx) => {
            if (e.key !== "escape") return;
            cx.stop_propagation();
            closeOverlay(props().overlay);
        }).child(super.render(cx));
    }
}
