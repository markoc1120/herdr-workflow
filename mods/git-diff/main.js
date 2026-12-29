// Git Diff with H to go back from a file's history as well as into it. It keeps the upstream name,
// so Git Panel opens this one.
import { setShared, shared } from "herdr";

import GitDiff from "./upstream.js";

export default class WorkflowGitDiff extends GitDiff {
    command(name, cx) {
        return super.command(name === "history" && this.req?.source.kind === "history" ? "back" : name, cx);
    }

    // Upstream sends the editor no line when the first change starts with a removed line, as most do.
    edit() {
        super.edit();
        const request = shared("file-editor.open");
        const rows = this.doc?.unified ?? [];
        const change = rows.findIndex(row => row.kind === "+" || row.kind === "-");
        const line = change >= 0 && rows.slice(change).find(row => row.next)?.next;
        if (line && request?.tab === this.tab && !request.select && this.req.source.kind === "work")
            setShared("file-editor.open", { ...request, select: { line, start: 0, end: 0 } });
    }

    button(t, id, icon, tip, name, options) {
        if (id === "gd-back") tip = "Back to what was shown before (H or B)";
        return super.button(t, id, icon, tip, name, options);
    }
}
