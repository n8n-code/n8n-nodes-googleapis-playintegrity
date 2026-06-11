import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { v1Description } from './resources/v1';

export class GoogleapisPlayintegrity implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Playintegrity',
		name: 'N8nDevGoogleapisPlayintegrity',
		icon: { light: 'file:./googleapis-playintegrity.svg', dark: 'file:./googleapis-playintegrity.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Play Integrity API verifies genuine app on genuine Android device with Google Play services, replacing SafetyNet Attestation.',
		defaults: { name: 'Googleapis Playintegrity' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisPlayintegrityApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "v1",
					"value": "v1",
					"description": ""
				}
			],
			"default": ""
		},
		...v1Description
		],
	};
}
