// Step 1: upload a file, overwrite it, and check whether the first version still exists.
// Run once with versioning OFF and once with versioning ON.
import { signedInClient, versionsOf, printVersions, text, BUCKET } from './lib.mjs';

const { supabase, uid } = await signedInClient();
const path = `${uid}/checklist.txt`;
const store = supabase.storage.from(BUCKET);

for (const [i, body] of ['v1: direct deposit form = missing', 'v2: direct deposit form = submitted'].entries()) {
  const { error } = await store.upload(path, new Blob([body], { type: 'text/plain' }), { upsert: true });
  console.log(`upload #${i + 1}:`, error ? `ERROR ${error.message}` : 'ok');
}

const { data: cur } = await store.download(path);
console.log('current content:', await text(cur));

const { data } = await versionsOf(supabase, path);
printVersions('versions of ' + path.split('/').pop(), data);
