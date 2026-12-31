const swaggerDocument = {
    openapi: '3.0.3',
    info: {
        title: 'NIBSS by Phoenix API',
        version: '1.0.0',
        description: 'API documentation for authentication, customer KYC, and account operations.',
    },
    servers: [
        {
            url: '/',
            description: 'Current server',
        },
    ],
    tags: [
        { name: 'Authentication' },
        { name: 'NIBSS' },
    ],
    paths: {
        '/api/register': {
            post: {
                tags: ['Authentication'],
                summary: 'Register a customer',
                security: [],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/RegisterRequest' },
                        },
                    },
                },
                responses: {
                    '200': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/login': {
            post: {
                tags: ['Authentication'],
                summary: 'Log in a customer',
                security: [],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/LoginRequest' },
                        },
                    },
                },
                responses: {
                    '200': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/onboard': {
            post: {
                tags: ['NIBSS'],
                summary: 'Onboard a fintech with NIBSS',
                description: 'Requires the owner role.',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/OnboardRequest' },
                        },
                    },
                },
                responses: {
                    '201': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/insert-kyc': {
            post: {
                tags: ['NIBSS'],
                summary: 'Submit a customer BVN or NIN to NIBSS',
                description: 'Requires the admin or owner role.',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/KycRequest' },
                        },
                    },
                },
                responses: {
                    '201': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/validate-kyc': {
            post: {
                tags: ['NIBSS'],
                summary: 'Validate a customer BVN or NIN',
                description: 'Requires the admin or owner role.',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/KycRequest' },
                        },
                    },
                },
                responses: {
                    '200': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/token': {
            get: {
                tags: ['NIBSS'],
                summary: 'Get a NIBSS access token',
                description: 'Requires the admin role.',
                security: [{ bearerAuth: [] }],
                responses: {
                    '200': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/create-account': {
            post: {
                tags: ['NIBSS'],
                summary: 'Create a customer account',
                description: 'Requires the user, admin, or owner role.',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/KycRequest' },
                        },
                    },
                },
                responses: {
                    '201': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/account-balance': {
            get: {
                tags: ['NIBSS'],
                summary: 'Get the authenticated customer account balance',
                description: 'Requires the user, admin, or owner role.',
                security: [{ bearerAuth: [] }],
                responses: {
                    '200': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/account-enquiry': {
            get: {
                tags: ['NIBSS'],
                summary: 'Get the authenticated customer account name',
                description: 'Requires the user, admin, or owner role.',
                security: [{ bearerAuth: [] }],
                responses: {
                    '200': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/accounts': {
            get: {
                tags: ['NIBSS'],
                summary: 'List NIBSS accounts',
                description: 'Requires the admin or owner role.',
                security: [{ bearerAuth: [] }],
                responses: {
                    '200': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/transfer': {
            post: {
                tags: ['NIBSS'],
                summary: 'Transfer funds',
                description: 'Requires the user or admin role.',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/TransferRequest' },
                        },
                    },
                },
                responses: {
                    '200': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
        '/api/nibss/transaction/{ref}': {
            get: {
                tags: ['NIBSS'],
                summary: 'Get transaction status by reference',
                description: 'Requires the user or admin role.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'ref',
                        in: 'path',
                        required: true,
                        schema: { type: 'string' },
                    },
                ],
                responses: {
                    '200': { $ref: '#/components/responses/Success' },
                    default: { $ref: '#/components/responses/Error' },
                },
            },
        },
    },
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
            },
        },
        schemas: {
            RegisterRequest: {
                type: 'object',
                required: ['firstName', 'lastName', 'email', 'password', 'dob', 'phone', 'kycID', 'kycType'],
                properties: {
                    firstName: { type: 'string' },
                    lastName: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                    password: { type: 'string', format: 'password' },
                    dob: { type: 'string', format: 'date-time' },
                    phone: { type: 'string' },
                    kycID: { type: 'string' },
                    kycType: { type: 'string', enum: ['bvn', 'nin'] },
                },
            },
            LoginRequest: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                    email: { type: 'string', format: 'email' },
                    password: { type: 'string', format: 'password' },
                },
            },
            OnboardRequest: {
                type: 'object',
                required: ['name', 'email'],
                properties: {
                    name: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                },
            },
            KycRequest: {
                type: 'object',
                required: ['kycID'],
                properties: {
                    kycID: { type: 'string' },
                },
            },
            TransferRequest: {
                type: 'object',
                required: ['to', 'amount'],
                properties: {
                    to: { type: 'string', description: 'Recipient account number.' },
                    amount: { type: 'number', minimum: 0 },
                },
            },
        },
        responses: {
            Success: {
                description: 'Request completed successfully.',
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            additionalProperties: true,
                        },
                    },
                },
            },
            Error: {
                description: 'Request failed.',
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            additionalProperties: true,
                        },
                    },
                },
            },
        },
    },
};

export default swaggerDocument;
