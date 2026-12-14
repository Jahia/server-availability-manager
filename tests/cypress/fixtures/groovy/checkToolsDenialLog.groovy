// Checks that RequireToolsAccessTag of the tools module still logs each denial at WARN, with the text that
// countToolsAccessDenials.groovy counts: otherwise a count of 0 proves nothing
import org.apache.logging.log4j.LogManager
import org.jahia.osgi.FrameworkService

def tagClass = 'org.jahia.modules.tools.taglibs.RequireToolsAccessTag'
def denial = 'Denying unauthorized access to tools resource'
def tools = FrameworkService.getBundleContext().getBundles().find { it.symbolicName == 'tools' }
def entry = tools?.getEntry(tagClass.replace('.', '/') + '.class')
if (entry == null) {
    setResult('the tools module holds no ' + tagClass)
} else if (!new String(entry.openStream().withCloseable { it.bytes }, 'ISO-8859-1').contains(denial)) {
    setResult(tagClass + ' no longer logs: ' + denial)
} else if (!LogManager.getLogger(tagClass).isWarnEnabled()) {
    setResult('the logger of ' + tagClass + ' drops WARN')
} else {
    setResult('logged')
}
