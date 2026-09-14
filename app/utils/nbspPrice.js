// Keep a price on one line where it matters: "4 000 DH" must never wrap as
// "4 / 000 DH". Swaps the spaces inside numbers and before the currency for
// non-breaking ones; the space after "dès"/"from" can still wrap.
export function nbspPrice(s) {
  return String(s)
    .replace(/(\d) (?=\d)/g, '$1 ')
    .replace(/ (DH|درهم)/g, ' $1')
}
