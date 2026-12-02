import { estallido } from "/js/effects/burst.js";

// Final Gambit: like Self-Destruct (radius 115), but it deals as much damage as the HP the user has left. The user faints.
export default estallido("final-gambit", 115, { vida: true });
