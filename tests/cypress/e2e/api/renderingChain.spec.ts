import {createUser, deleteUser, grantRoles, revokeRoles} from '@jahia/cypress';
import {healthCheck} from '../../support/gql';
import {healthCheckAPI} from '../../support/utils';

// The markup of renderingChain.jsp and renderingChain.included.jsp, as markupOf keeps it
const expectedMessage = 'Rendering Chain works properly: <div><span>Rendering Chain Test initialized</span></div><legend>Included properly</legend><div><span>Rendering Chain Test initialized</span></div>';

// Drops the HTML comments that the render chain adds, and the whitespace between tags
const markupOf = (message: string): string => message.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim();

describe('RenderingChain probe', () => {
    const caller = {username: 'samRenderingChainUser', password: 'samRenderingChain286'};

    before(() => {
        createUser(caller.username, caller.password);
        // The role server-administrator grants the healthcheck, and only system-administrator grants systemToolsAccess
        grantRoles('/', ['server-administrator'], caller.username, 'USER');
    });

    after(() => {
        cy.apolloClient();
        revokeRoles('/', ['server-administrator'], caller.username, 'USER');
        deleteUser(caller.username);
    });

    it('renders its own views and no page of the tools module', () => {
        healthCheck({severity: 'CRITICAL', includes: ['RenderingChain']}).then(r => {
            expect(markupOf(r.probes[0].status.message)).to.eq(expectedMessage);
        });
    });

    it('logs no tools access denial when a user without tools access calls the healthcheck', () => {
        cy.executeGroovy('groovy/checkToolsDenialLog.groovy').then(control => {
            expect(control).to.eq('logged');
        });
        cy.executeGroovy('groovy/markJahiaLog.groovy').then(marker => {
            healthCheckAPI({includes: 'RenderingChain'}, caller).then(response => {
                expect(response.status).to.eq(200);
                expect(response.body.probes[0].status.health).to.eq('GREEN');
            });
            healthCheck({severity: 'CRITICAL', includes: ['RenderingChain'], auth: caller}).then(r => {
                expect(r.probes[0].status.health).to.eq('GREEN');
            });
            cy.executeGroovy('groovy/countToolsAccessDenials.groovy', {MARKER: marker}).then(denials => {
                expect(denials).to.eq('0');
            });
        });
    });
});
