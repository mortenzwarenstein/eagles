/** Small DOM helpers for the client-side scripts. */

/** `querySelector` for hooks that are known to exist. */
export const $ = <T extends Element = HTMLElement>(el: ParentNode, selector: string) => el.querySelector<T>(selector)!

/** Parses a JSON `data-*` attribute. */
export const readJson = <T>(el: HTMLElement, key: string): T => JSON.parse(el.dataset[key]!)
