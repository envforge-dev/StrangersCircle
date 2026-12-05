# Event thumbnail system

Approved design direction: recognizable black line illustrations, white/cream and acid lime, clear activity cues. Existing homepage assets are unchanged. A new library provides 60 reusable SVG compositions: ten per category, five different activity motifs, each with a two-friend and small-group composition. These are not 60 independently drawn full scenes; the group figures and motif variants are deliberately reused to retain consistency. No runtime AI generation.

Open Host → Try event thumbnail creator in the frontend. Choose category, enter sample title and neighbourhood, select an illustration, or reset to the suggested default. The preview updates immediately. No event is created or published. Actual host authorization and event creation are pending. The frontend displays real title text separately from the illustration. Existing event cards keep approved artwork if no thumbnail ID is present.

Backend handoff: persist a stable thumbnailId from the catalog with the event category; validate IDs and category match. No image upload is necessary for templates. Optional genuine venue photos on detail screens need agreed upload, moderation and storage APIs. Do not silently change event categories or accept arbitrary image URLs. A future catalog wire format must map to the existing view model; no endpoints are implemented here.

Verification: generated inventory checked for 60 unique IDs, ten per category and matching asset paths; unit tests added. Dependency install, React build and browser/visual QA have not been run in this environment.
