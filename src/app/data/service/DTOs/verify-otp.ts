import { BaseResponse } from './base-response'
export class VerifyOtpRequest {
    mbNo: string;
    osType: string;
    code: string;
    verifyType: string;
    cCode: string;
    cntNo: string;
}
export class VerifyDigitsRequest {
    mobNo: string;
    id: string;
    apiUrl:string;
    credentials:string;
}

export class VerifyOtpResponse extends BaseResponse {
    authorization: string;
}