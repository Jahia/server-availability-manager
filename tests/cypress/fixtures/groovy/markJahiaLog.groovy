// Writes a unique line to jahia.log, after which countToolsAccessDenials.groovy counts
def marker = 'sam-rendering-chain-test-' + UUID.randomUUID()
log.info(marker)
setResult(marker)
