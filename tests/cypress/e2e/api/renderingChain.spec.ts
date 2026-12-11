import {createUser, deleteUser, grantRoles, revokeRoles} from '@jahia/cypress';
import {healthCheck} from '../../support/gql';
import {healthCheckAPI} from '../../support/utils';

describe('RenderingChain probe', () => {
    const caller = {user: 'samRenderingChainUser', pass: 'samRenderingChain286'};
    const countToolsAccessDenials = () => cy.executeGroovy('groovy/countToolsAccessDenials.groovy');

    before(() => {
        createUser(caller.user, caller.pass);
        // The role server-administrator grants the healthcheck, and only system-administrator grants systemToolsAccess
        grantRoles('/', ['server-administrator'], caller.user, 'USER');
    });

    after(() => {
        revokeRoles('/', ['server-administrator'], caller.user, 'USER');
        deleteUser(caller.user);
    });

    // "Support Tools" is the title of /modules/tools/index.jsp, which root is allowed to see
    it('renders no page of the tools module', () => {
        healthCheck({severity: 'CRITICAL', includes: ['RenderingChain']}).should(r => {
            const message = r.probes[0].status.message;
            expect(message).to.contain('Rendering Chain Test initialized');
            expect(message).to.contain('Included properly');
            expect(message).not.to.contain('Support Tools');
        });
    });

    it('logs no tools access denial when a user without tools access calls the healthcheck', () => {
        countToolsAccessDenials().then(deniedBefore => {
            healthCheckAPI({includes: 'RenderingChain'}, caller).then(response => {
                expect(response.status).to.eq(200);
                expect(response.body.probes[0].status.health).to.eq('GREEN');
            });
            countToolsAccessDenials().then(deniedAfter => {
                expect(deniedAfter).to.eq(deniedBefore);
            });
        });
    });
});
