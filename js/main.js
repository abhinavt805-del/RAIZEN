/* ==========================================================================
   RAIZEN websites — main.js
   Page bootstrap. Runs first (in <head>) to flag that JavaScript is active so
   CSS can enable progressive enhancements such as scroll reveal.
   Load order on every page:
     <head>  main.js                                  (no defer)
     </body> components.js → navigation.js → interactions.js
   ========================================================================== */
document.documentElement.classList.add("js");
