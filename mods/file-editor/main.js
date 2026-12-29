// Opens files in herdr-nvim. Git Diff and Git Panel open the mod named file-editor when you edit a
// file, so this one has that name. Its pane closes as soon as Neovim has the file.
import { View, div } from "gpui-kit";
import { appHome, checking, exec, notify, panes, props, run, shared, theme } from "herdr";

async function openInNeovim({ tab, path, on, select }) {
    if (on) throw new Error(`${path} is on ${on}. Only files on this computer can open here.`);
    const file = select?.line ? `${path}:${select.line}` : path;
    const result = await exec(`${appHome()}/mods/herdr-nvim/bin/herdr-nvim`, ["open", "--tab", tab, file]);
    if (result.code !== 0) throw new Error(result.stderr.trim() || "herdr-nvim could not open the file.");
}

export default class FileEditor extends View {
    init(_, cx) {
        if (checking()) return;
        const tab = props()?.tab;
        const request = shared("file-editor.open");
        cx.spawn(async (cx) => {
            // Herdr lists this pane only after the command that opened it has finished.
            await cx.sleep(50);
            try {
                // Herdr can restore this pane after a restart; that is not a new request.
                if (request?.tab === tab && Date.now() - request.at < 10000) await openInNeovim(request);
            } catch (error) {
                notify({ title: "Cannot open in Neovim", body: error.message, level: "error" });
            }
            const pane = panes().find(pane => pane.mod === "file-editor" && pane.tab === tab);
            if (pane) run("pane.close", { pane: pane.pane });
        });
    }

    render() {
        return div().size_full().p(16).text_color(theme().muted).child("Opening in Neovim…");
    }
}
