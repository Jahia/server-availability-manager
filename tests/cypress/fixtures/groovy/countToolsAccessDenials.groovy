// Counts the lines that RequireToolsAccessTag of the tools module logs when it denies a page, after the line MARKER
def dir = new File(System.getProperty('jahia.log.dir'))
// At midnight jahia.log rolls over to jahia_<date>.log, which can then hold MARKER
def rolled = dir.listFiles().findAll { it.name ==~ /jahia_\d{4}-\d{2}-\d{2}\.log/ }.sort { it.name }
def lines = (rolled.takeRight(1) + new File(dir, 'jahia.log')).collectMany { it.readLines() }
def start = lines.findLastIndexOf { it.contains('MARKER') }
if (start < 0) {
    // A result, and not an exception, so the assertion of the spec shows the cause
    setResult('jahia.log holds no line MARKER')
    return
}
setResult(String.valueOf(lines.drop(start + 1).count { it.contains('Denying unauthorized access to tools resource') }))
