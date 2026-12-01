/**
 * The notice a screen reader needs on a link that opens a new tab. Put it
 * inside the link, after its label: it is invisible, and read as part of the
 * link's name.
 */
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>

export default NewTab
