import {addNode, deleteNode} from '@jahia/cypress';

describe('RenderingChain content', () => {
    const parentPath = '/sites/systemsite/home';
    const nodeName = 'renderingChainContentTest';
    const text = 'R&D <b>team</b>';

    before(() => {
        addNode({
            parentPathOrId: parentPath,
            name: nodeName,
            primaryNodeType: 'sam:renderingChain',
            properties: [{name: 'text', value: text}]
        });
    });

    after(() => {
        deleteNode(`${parentPath}/${nodeName}`);
    });

    it('shows its text as typed in both views', () => {
        cy.login();
        cy.request(`/cms/render/default/en${parentPath}/${nodeName}.html.ajax`).then(response => {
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
