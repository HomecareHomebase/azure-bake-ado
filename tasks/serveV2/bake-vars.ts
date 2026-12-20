// Builds the global variables file that Bake reads into its variable map with js-yaml.
// Each key and value is written as a JSON string: a JSON string is a valid YAML double-quoted scalar, so an
// apostrophe, a quote, a backslash, a line break or a "---" line in a value can't end the value early or start a
// new document, and every value is still read back as the same string.
export function formatBakeVariables(env: { [key: string]: string | undefined }, excludedPrefixes: string[]): string {
    let bakeVars: string = ""
    for (const envvar in env) {
        const upperVar = envvar.toUpperCase()
        if (!excludedPrefixes.some(prefix => upperVar.startsWith(prefix)))
            bakeVars += JSON.stringify(envvar) + ": " + JSON.stringify(env[envvar] || "") + "\n"
    }
    return bakeVars
}
