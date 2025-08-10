// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';


export function activate(context: vscode.ExtensionContext) {
	console.log('Quick Snippet Suggester is now active!');

	// Register the main command
	const disposable = vscode.commands.registerCommand('quick-snippet-suggester.helloWorld', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			vscode.window.showInformationMessage('No active editor found.');
			return;
		}

		const language = editor.document.languageId;
		let snippets: { label: string; snippet: string; description: string }[] = [];

		// Example: Add more languages and snippets as needed
		if (language === 'javascript' || language === 'typescript') {
			snippets = [
				{
					label: 'for loop',
					snippet: 'for (let i = 0; i < ${1:array}.length; i++) {\n    ${2:// code}\n}',
					description: 'Basic for loop'
				},
				{
					label: 'async function',
					snippet: 'async function ${1:name}(${2:params}) {\n    ${3:// code}\n}',
					description: 'Async function declaration'
				}
			];
		} else if (language === 'python') {
			snippets = [
				{
					label: 'for loop',
					snippet: 'for ${1:item} in ${2:iterable}:\n    ${3:# code}',
					description: 'Basic for loop'
				},
				{
					label: 'def function',
					snippet: 'def ${1:func_name}(${2:params}):\n    ${3:# code}',
					description: 'Function definition'
				}
			];
		}

		if (snippets.length === 0) {
			vscode.window.showInformationMessage('No snippet suggestions for this file type.');
			return;
		}

		const pick = await vscode.window.showQuickPick(
			snippets.map(s => ({ label: s.label, description: s.description, snippet: s.snippet })),
			{ placeHolder: 'Select a snippet to insert' }
		);

		if (pick && pick.snippet) {
			editor.insertSnippet(new vscode.SnippetString(pick.snippet));
		}
	});

	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
