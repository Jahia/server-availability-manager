import {createUser, deleteUser, grantRoles, revokeRoles} from '@jahia/cypress';
import {healthCheck} from '../../support/gql';
import {healthCheckAPI} from '../../support/utils';

// The markup of renderingChain.jsp and renderingChain.included.jsp, as markupOf keeps it
const expectedMessage = 'Rendering Chain works properly: <div><span>Rendering Chain Test initialized</span></div><legend>Included properly</legend><div><span>Rendering Chain Test initialized</span></div>';

// Drops the HTML comments that the render chain adds, and the whitespace between tags
const markupOf = (message: string): string => message.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim();

describe('RenderingChain probe', () => {
    const caller = {user: 'samRenderingChainUser', pass: 'samRenderingChain286'};

    before(() => {
        createUser(caller.user, caller.pass);
        // The role server-administrator grants the healthcheck, and only system-administrator grants systemToolsAccess
        grantRoles('/', ['server-administrator'], caller.user, 'USER');
    });

    after(() => {
        revokeRoles('/', ['server-administrator'], caller.user, 'USER');
        deleteUser(caller.user);
    });

    it('renders its own views and no page of the tools module', () => {
        healthCheck({severity: 'CRITICAL', includes: ['RenderingChain']}).then(r => {
            expect(markupOf(r.probes[0].status.message)).to.eq(expectedMessage);
        });
    });

    it('logs no tools access denial when a user without tools access calls the healthcheck', () => {
        cy.executeGroovy('groovy/markJahiaLog.groovy').then(marker => {
            healthCheckAPI({includes: 'RenderingChain'}, caller).then(response => {
                expect(response.status).to.eq(200);
                expect(response.body.probes[0].status.health).to.eq('GREEN');
            });
            healthCheck({severity: 'CRITICAL', includes: ['RenderingChain'], auth: {username: caller.user, password: caller.pass}}).then(r => {
                expect(r.probes[0].status.health).to.eq('GREEN');
            });
            cy.apolloClient();
            cy.executeGroovy('groovy/countToolsAccessDenials.groovy', {MARKER: marker}).then(denials => {
                expect(denials).to.eq('0');
            });
        });
    });
});
