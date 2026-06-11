import type { INodeProperties } from 'n8n-workflow';

export const v1Description: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"v1"
					]
				}
			},
			"options": [
				{
					"name": "Playintegrity Decode Integrity Token",
					"value": "Playintegrity Decode Integrity Token",
					"action": "Playintegrity Decode Integrity Token",
					"description": "Decodes the integrity token and returns the token payload.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"packageName\"]}}:decodeIntegrityToken"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/{packageName}:decodeIntegrityToken",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"v1"
					],
					"operation": [
						"Playintegrity Decode Integrity Token"
					]
				}
			}
		},
		{
			"displayName": "Package Name",
			"name": "packageName",
			"required": true,
			"description": " Package name of the app the attached integrity token belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"v1"
					],
					"operation": [
						"Playintegrity Decode Integrity Token"
					]
				}
			}
		},
		{
			"displayName": "Integrity Token",
			"name": "integrityToken",
			"type": "string",
			"default": "",
			"description": "Encoded integrity token.",
			"routing": {
				"send": {
					"property": "integrityToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"v1"
					],
					"operation": [
						"Playintegrity Decode Integrity Token"
					]
				}
			}
		},
];
