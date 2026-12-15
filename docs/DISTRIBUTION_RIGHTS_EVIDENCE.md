# Distribution-rights evidence and remaining clearance

Scope: engineering evidence, not legal advice or a new licence grant. Parent #307. Do not conflate source access, hashes, review status and redistribution permission.

| Material | Evidence | Remaining decision |
| --- | --- | --- |
| 34 Fluent SVGs | exact upstream Git blob matches, pinned source and MIT notice | retain notice and verify future emitted bytes |
| 41 synthetic audio files | current emitted hashes match both manifests; generator script identifies native eSpeak profiles and FFmpeg libopus | confirm exact voice/version and ownership of text for the older 39 recordings; no MBROLA or third-party voice assumed. Review pronunciation and offline playback independently |
| Two generated PWA icons | byte-identical isolated regeneration matches candidate inventory | first-party software generation; maintainer must confirm ownership/reuse scope |
| Quiet Creek illustration | blob a67f55dbc818693df16f15c88249476838ee39b1; introduced 25d115e7, polished 8ab204ea; no linked/embedded image/script found | confirm original authorship and licence |
| NCERT/SOF material | no source PDFs in candidate; general skills and independently authored exercises can be mapped to curricula | review expressive derivatives and assessment references individually; do not redistribute protected source expression without permission |
| Lexicon | separate upstream CC BY / CC BY-SA evidence | verify exact derivatives, attribution and share-alike obligations |
| Remaining original educational expression | three expressly designated files in LICENSE_SCOPE.md | file-level owner confirmation and licence; don't infer a blanket CC grant |

## Audio tool evidence

eSpeak project author Jonathan Duddington explained in 2009 and 2013 that native eSpeak generated speech output is not covered by the program's GPL and may be used freely; separate voice-data restrictions still matter. See https://sourceforge.net/p/espeak/discussion/538920/thread/c6944a60/ . This supports the documented native eSpeak generation method, not ownership of the input stories, external voice data, or each specific historical byte. FFmpeg's own licensing concerns the tool and bundled components (https://ffmpeg.org/legal.html); verify that the shipped APK contains generated media rather than redistributing the generator binary. Do not treat audio editorial approval as a licence.

Record actual author/source, path and hash, applicable licence, permission evidence and release disposition for unresolved files. Remove or replace files that cannot be cleared. No public signed release or F-Droid submission before the relevant gates are satisfied.
