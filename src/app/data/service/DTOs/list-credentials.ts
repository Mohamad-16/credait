import { Filter} from './common'
    export class ListCredentialRequest {
        index: number;
        limit: number;
        lstRecvDt: string;
        sortingKey: string;
        sortBy: string;
        filters: Filter[];
        text: string;
        type: string;
    }
    
    export class Credential {
        credentialName: string;
        id: string;
        type: string;
        definition:string;
        industryId: Array<string>;
        meaning: Array<string>;
    }

    export class ListCredentialResponse {
        index: number;
        limit: number;
        total: number;
        lstRecvDt: string;
        sortingKey: string;
        sortBy: string;
        data: Credential[];
    }
