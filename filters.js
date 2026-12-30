// Filters for the QUIK Filter Tester. Edit this file, save it, and reload index.html.
//
// Each filter has:
//   id            the number shown in the tester
//   name          the name shown in the tester
//   pattern       the regex exactly as it is in QUIK, pasted between String.raw` and `
//                 (keep String.raw, otherwise the backslashes are lost)
//   optional      leave out for a normal filter. A short description makes the filter
//                 active only while the tester's checkbox is ticked
//   addTermsHere  set to true on the one filter that "Apply to filters" adds terms to.
//                 Its pattern must end with ).*
//
// QUIK patterns must match the whole message, so start with (?is).* and end with .*

const FILTERS = [
  { id: 1, name: 'Donation / fundraising',
    pattern: String.raw`(?is).*(chip\s+in|\bdonate\b|donation|fundraising|matching\s+gift|\d+x[-\s]+match(ed)?|matched\s+\d+x|tax-deductible\s+gift|gifts?\s+(is|are|will\s+be)\s+matched|actblue|winred).*` },

  { id: 2, name: 'Polls, petitions, organizations', addTermsHere: true,
    pattern: String.raw`(?is).*(take\s+the\s+poll|official\s+poll|voter\s+survey|sign\s+the\s+petition|petition|super\s+pac|dccc|nrcc|dscc|nrsc|\bmaga\b|dem\s+majorities|dark\s+money|switch\s+parties|dsiwin|demswho|npr\s+funding|voter\s+participation|fight\s+for\s+reform|sierra\s+club|good360|safe\s+horizon|wilderness\s+society|progressaf|voting\s+rights|presidential\s+election|\b(democrats?|republicans?)\b).*` },

  { id: 3, name: 'Fundraising urgency',
    pattern: String.raw`(?is).*(midnight\s+deadline|end.of.month\s+deadline).*` },

  { id: 4, name: 'Politician names',
    pattern: String.raw`(?is).*\b(obama|biden|clinton|trump|bush|pelosi|mcconnell|schumer|desantis|newsom|ocasio-cortez|aoc|kamala\s+harris|elizabeth\s+warren|bernie\s+sanders|jd\s+vance|j\.d\.\s+vance|ted\s+cruz|marco\s+rubio)\b.*` },

  { id: 5, name: 'Optional broader words', optional: 'broader political words',
    pattern: String.raw`(?is).*\b(campaign|election|ballot|congress|senate)\b.*` },

  { id: 6, name: 'Stylized letters',
    pattern: String.raw`(?is).*[\x{1D400}-\x{1D7FF}]{3,}.*` },
];
