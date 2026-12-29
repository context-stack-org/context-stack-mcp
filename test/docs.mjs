import assert from "node:assert/strict";
import { handleJsonRpc } from "../src/mcp/handler.js";
import { plainGlossary } from "../src/glossary-data.js";

const rpc = async (method, params = {}) => handleJsonRpc({jsonrpc:"2.0", id:"docs", method, params});
const listed = (await rpc("resources/list")).result.resources
  .filter(resource => resource.uri.startsWith("context-stack://docs/"));
assert.equal(listed.length,11);
assert.equal(plainGlossary.length,19);
for(const entry of plainGlossary){
 for(const term of [entry.word,entry.technical_name,entry.shop_floor,...entry.also_called].filter(Boolean)){
  const answer=await rpc("tools/call",{name:"get_glossary_term",arguments:{term}});
  assert.ok(answer.result.content[0].text.includes(entry.meaning),term);
  if (entry.limit) assert.ok(answer.result.content[0].text.includes("Good to know: " + entry.limit), term);
  else assert.ok(!answer.result.content[0].text.includes("Good to know:"), term);
 }
}
for(const term of ["subject rule","approval","held step","step-up","signed approval","data level"]){
 const answer=await rpc("tools/call",{name:"get_glossary_term",arguments:{term}});
 assert.ok(answer.result.content[0].text.includes("Read more:"),term);
}
const fetchBefore=globalThis.fetch;
const seen=[];
try{
 globalThis.fetch=(url, options)=>{
  assert.equal(options.redirect,"manual");
  seen.push(url);
  return Promise.resolve(new Response("# Public docs\n",{status:200,headers:{"content-type":"text/markdown"}}));
 };
 for(const resource of listed){
  const answer=await rpc("resources/read",{uri:resource.uri});
  assert.equal(answer.result.contents[0].text,"# Public docs\n");
 }
 for(const uri of ["https://example.com/docs/index.md","context-stack://docs/../glossary","context-stack://docs/unknown"]){
  assert.ok((await rpc("resources/read",{uri})).error,uri);
 }
 assert.deepEqual(seen,listed.map(resource=>"https://context-stack.org/docs/"+resource.uri.split("/").at(-1)+".md"));
}finally{
 globalThis.fetch=fetchBefore;
}
console.log("Docs resources and all 19 glossary entries passed.");
