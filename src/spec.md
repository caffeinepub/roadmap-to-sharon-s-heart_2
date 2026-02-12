# Specification

## Summary
**Goal:** Constrain the final Valentine prompt “No” button dodge behavior so it stays fully within the viewport and remains close to its original position.

**Planned changes:**
- Reduce the “No” button dodge displacement distance and constrain movement to a small bounded radius around its initial/original position.
- Clamp dodge positioning so the “No” button never renders partially or fully off-screen during cursor-approach dodges.
- Preserve the existing dodge trigger behavior and maximum of 5 dodges, ensuring it returns to its original position without leaving any persistent offset and keeping the current “No” click escalation flow intact.

**User-visible outcome:** On the final Valentine prompt, the “No” button still dodges the cursor but always stays fully visible and near where it started, then returns cleanly after the dodge limit without disrupting the existing flow.
