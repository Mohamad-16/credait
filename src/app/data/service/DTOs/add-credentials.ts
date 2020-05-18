import { BaseResponse } from './base-response'

export class AddCredentialRequest {
    index: number;
    limit: number;
    lstRecvDt: string;
    sortingKey: string;
    sortBy: string;
    text: string;
    type: string;
}

export class AddCredentialResponse {
    index: number;
    limit: number;
    total: number;
    lstRecvDt: string;
    sortingKey: string;
    sortBy: string;
    text: string;
    data: any[];
}