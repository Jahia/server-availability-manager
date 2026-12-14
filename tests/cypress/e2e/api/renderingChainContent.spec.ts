/// <reference lib="dom" />
import {addNode, deleteNode, getNodeByPath} from '@jahia/cypress';

describe('RenderingChain content', () => {
    const parentPath = '/sites/systemsite/home';
    const nodeName = 'renderingChainContentTest';
    const nodePath = `${parentPath}/${nodeName}`;
    const text = 'R&D <b>team</b>';

    const removeNode = () => {
        deleteNode(nodePath).its('data.jcr.deleteNode').should('eq', true);
    };

    before(() => {
        // A run stopped before the after() hook leaves the node in place.
        getNodeByPath(nodePath).then(result => {
            if (result?.data?.jcr?.nodeByPath) {
                removeNode();
            }
        });
        addNode({
            parentPathOrId: parentPath,
            name: nodeName,
            primaryNodeType: 'sam:renderingChain',
            properties: [{name: 'text', value: text}]
        }).its('data.jcr.addNode.uuid').should('be.a', 'string');
    });

    after(() => {
        removeNode();
    });

    it('shows its text as typed in both views', () => {
        cy.login();
        cy.request(`/cms/render/default/en${nodePath}.html.ajax`).then(response => {
            const fragment = new DOMParser().parseFromString(response.body, 'text/html');
            const spans = Array.from(fragment.querySelectorAll('div > span')).filter(span => span.textContent.startsWith('R&D'));
            expect(spans).to.have.length(2);
            spans.forEach(span => {
                expect(span.textContent).to.eq(text);
                expect(span.children).to.have.length(0);
            });
        });
    });
});
