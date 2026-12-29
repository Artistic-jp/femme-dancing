import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const provider = new FemmeViewProvider(context.extensionUri);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider('femmeView', provider)
  );
}

class FemmeViewProvider implements vscode.WebviewViewProvider {
  constructor(private readonly _extensionUri: vscode.Uri) {}

  public resolveWebviewView(webviewView: vscode.WebviewView) {
    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(this._extensionUri, 'media')]
    };

    const happyUri = webviewView.webview.asWebviewUri(
      vscode.Uri.joinPath(this._extensionUri, 'media', 'happy.gif')
    );
    const cryingUri = webviewView.webview.asWebviewUri(
      vscode.Uri.joinPath(this._extensionUri, 'media', 'crying.gif')
    );
const sadUri = webviewView.webview.asWebviewUri(
      vscode.Uri.joinPath(this._extensionUri, 'media', 'sad.gif')
    );
const larpUri = webviewView.webview.asWebviewUri(
      vscode.Uri.joinPath(this._extensionUri, 'media', 'larp.gif')
    );



    webviewView.webview.html = `
      <!DOCTYPE html>
      <html lang="en" style="width:100%; height:100%; margin:0; padding:0;">
      <body style="width:100%; height:100%; margin:0; padding:0; display:flex; justify-content:center; align-items:center; overflow:hidden; background:transparent;">
        <img id="femme" src="${happyUri}" style="width:100%; height:100%; object-fit:contain; cursor:pointer;" title="Click to switch animation" />
        <script>
          const gifs = ["${happyUri}", "${cryingUri}", "${sadUri}", "${larpUri}"];
          let current = 0;
          const img = document.getElementById('femme');

          img.addEventListener('click', () => {
            current = (current + 1) % gifs.length;
            img.src = gifs[current];
          });
        </script>
      </body>
      </html>
    `;
  }
}

export function deactivate() {}
