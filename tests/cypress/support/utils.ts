/* eslint-disable @typescript-eslint/no-explicit-any */
import Chainable = Cypress.Chainable
import {AuthMethod} from './gql';

type HealthCheckQuery = Record<string, string | number | boolean | null | undefined>;

/**
 * Executes a call to healthcheck REST API endpoint
 * @param qs
 * @param caller the user who calls the endpoint, root by default
 */
export const healthCheckAPI = (qs?: HealthCheckQuery, caller?: Pick<AuthMethod, 'username' | 'password'>): Chainable<Cypress.Response<any>> => {
    return cy.request({
        url: `${Cypress.config().baseUrl}/modules/healthcheck`,
        qs,
        headers: {
            referer: Cypress.config().baseUrl
        },
        auth: {
            user: caller?.username ?? 'root',
            pass: caller?.password ?? Cypress.env('SUPER_USER_PASSWORD'),
            sendImmediately: true
        },
        failOnStatusCode: false
    });
};
