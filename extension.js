const vscode = require('vscode');

const clrRegex = /\{\s*red:\s*([0-9]*\.?[0-9]+)\s*,\s*green:\s*([0-9]*\.?[0-9]+)\s*,\s*blue:\s*([0-9]*\.?[0-9]+)(?:\s*,\s*alpha:\s*([0-9]*\.?[0-9]+))?\s*\}/g;

const colorProvider = {
    provideDocumentColors(document) {
        const text = document.getText();
        const results = [];

        clrRegex.lastIndex = 0;

        let match;
        while ((match = clrRegex.exec(text)) !== null) {
            const r = clamp01(parseFloat(match[1]));
            const g = clamp01(parseFloat(match[2]));
            const b = clamp01(parseFloat(match[3]));
            const a = match[4] !== undefined ? clamp01(parseFloat(match[4])) : 1;

            const start = document.positionAt(match.index);
            const end   = document.positionAt(match.index + match[0].length);

            results.push(
                new vscode.ColorInformation(
                    new vscode.Range(start, end),
                    new vscode.Color(r, g, b, a)
                )
            );
        }

        return results;
    },

    provideColorPresentations(color, context) {
        const r = fmt(color.red);
        const g = fmt(color.green);
        const b = fmt(color.blue);
        const a = fmt(color.alpha);

        const originalText = context.document.getText(context.range);
        const hadAlpha = /alpha\s*:/.test(originalText);

        let label;
        if (hadAlpha || color.alpha < 1) {
            label = `{ red: ${r}, green: ${g}, blue: ${b}, alpha: ${a} }`;
        } else {
            label = `{ red: ${r}, green: ${g}, blue: ${b} }`;
        }

        return [new vscode.ColorPresentation(label)];
    }
};

function clamp01(v) {
    return Math.max(0, Math.min(1, v));
}

function fmt(v) {
    return parseFloat(v.toFixed(3)).toString();
}

function activate(context) {
    const selector = [
        { scheme: 'file',     pattern: '**' },
        { scheme: 'untitled', language: 'javascript' },
        { scheme: 'untitled', language: 'javascriptreact' },
        { scheme: 'untitled', language: 'typescript' },
        { scheme: 'untitled', language: 'typescriptreact' },
    ];

    const disposable = vscode.languages.registerColorProvider(selector, colorProvider);
    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };