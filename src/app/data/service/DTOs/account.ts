import { BaseResponse } from './base-response'
import { } from './common'

export class SearchRequest {
    index: number;
    limit: number;
    lstRecvDt: string;
    sortingKey: string;
    sortBy: string;
    text: string;
    type: string;
}

export class SearchResponse {
    index: number;
    limit: number;
    total: number;
    lstRecvDt: string;
    sortingKey: string;
    sortBy: string;
    text: string;
    data: any[];
}