# components/people/

`lead-card.tsx`: a full-colour portrait with a caption (no card chrome) that falls back to initials when `image` is null. The role links to the lead's subteam page (first slug in `lead.subsystems`) and is plain text when there is none. When `linkedin` is set, the portrait itself links to it (new tab) and slowly zooms on hover (motion-safe); there is no separate LinkedIn text link.
