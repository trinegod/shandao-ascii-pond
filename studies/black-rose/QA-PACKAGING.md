# Black Rose — publication and repository packaging

December 3, 2026, America/Phoenix.

The official Sites helper pushed source commit `432ed4776d8e123ebb19f99ac62bdc880628f163`. Its deployment archive contains only `dist/index.html` and the hosting manifest under `dist/.openai/hosting.json`; archived HTML was checked byte-for-byte against the reviewed build. Private publication succeeded at [the animated study URL](https://shandao-black-rose-study.thescale.chatgpt.site).

The final hosted-build candidate was retested locally at 390×844 after the resource cleanup change. Native click produced response count1 and attention .517 in phase `living`, then settled to0 while frames advanced from168 to317. The document remained390×844. The live URL reached the expected ChatGPT sign-in gate in the task browser. Backend deployment is verified; authenticated hosted rendering was not inspected in that browser.

Public backup is isolated under `studies/black-rose/`; only the repository README links to it. No main scene, route, navigation, build input or existing study was modified. The public copy excludes Sites identity, credentials, Git internals and runtime data. The unused original angular-logo asset is omitted; this study displays its alternate serif wordmark.

Runtime JS, CSS, HTML template, font files, vendor library and tests match the hosted source. The portable packager imports esbuild normally and writes `preview/`. Its artifact is855,376 bytes, SHA-256 `b7dc17ec1df3585f36e83cca91c12bae1da41093522cb533bc1c8f0b6b54cce2`. The hosted artifact is855,355 bytes, SHA-256 `a1ec51a1ca4d19ec06f1ec62df81fd6677c03d1a34f9fdce1be7bc019355ad8e`. The parent repository TypeScript settings cause a strict-mode prologue and minified-name differences in the portable build; scene sources are identical. Both hashes are recorded in `STUDY.json`.

Independent packaging audit verified15 source/font/vendor/test file pairs, both hashes, six passing tests and absence of copied secrets/hosting metadata. It requested an explicit study-directory step in the README; that instruction is now included. No new browser performance claim is made for the packaged file. Refer to the primary and independent QA notes for device, background-suspension and motion-testing limits.
