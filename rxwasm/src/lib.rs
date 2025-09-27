use regex::{Regex};
use wasm_bindgen::prelude::*;
use dom_query::{Document, Matcher};

#[wasm_bindgen]
extern "C" {
    #[wasm_bindgen(js_namespace = console)]
    fn log(s: &str);
}

#[wasm_bindgen]
pub fn search(query: &str, content: &str) -> Vec<String> {
    let doc = Document::from(content);

    let body = doc.body().unwrap();
    let mut results = vec![];
    let regex = Regex::new(query);
    match regex {
        Ok(re) => {
            let matcher = Matcher::new(":only-text").unwrap();
            let finds = doc.select_matcher(&matcher);
            for node in finds.nodes() {
                let text = node.text();
                let text = text.trim();
                let rep = format!(r#"<span style="background-color:red;">$0</span>"#);
                let text = re.replace_all(&text, rep).to_string();
                node.set_html(text);
            }
            results.push(body.html().to_string());
        }
        Err(err) => {
            log(&format!("[WASM] Error compiling regex: {err}"));
            return vec![];
        }
    }

    results
}