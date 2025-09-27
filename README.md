# RX Search


## ABOUT
#### A simple browser extension that uses regular expressions to search web pages using WebAssembly and Rust

## FEATURES
- A simple regex search browser extension
- Search web pages using regular expressions
- Uses WASM module with Rust to handle search logic
- can handle web pages with huge wall of texts
- highlights matches with red backgroun

## LIMITATIONS
- only searches nodes with text content e.g. `<p>some text</p>`
- a node with mixed text and node will not be hit by the search e.g. `<p>"foo"<span>bar</span>"baz"<p>`
- JavaScript stops working as soon as search is enabled. Must refresh page to restore to previous state.

## DEVELOPMENT AND TESTING
- Clone this repository
- Install dependencies using `bun install`
- From the root directory, navigate to the `rxwasm` folder to build the WASM module using `wasm-pack build --target bundler`
- From the root directory, run `./scripts/build.sh` in your terminal to build the extension
- Open the extensions tab of you chromium-based browser, then enable Developer mode.
- Click `Load unpacked` and browse to the `dist` folder after running the build scripts.
- Reload the current tab of you browser. Click on the `R` icon on the extensions toolbar
- Enter a search keyword or pattern and see the matches highlighted in red