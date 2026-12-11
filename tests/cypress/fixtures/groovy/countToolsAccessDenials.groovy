// RequireToolsAccessTag of the tools module logs this line each time it denies a page
def count = 0
new File(System.getProperty('jahia.log.dir'), 'jahia.log').eachLine { line ->
    if (line.contains('Denying unauthorized access to tools resource')) {
        count++
    }
}
setResult(String.valueOf(count))
