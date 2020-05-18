export class ValidationHelper {
    public static isNullOrEmpty(value: string): boolean {
        if (undefined === value || null === value || value.length === 0) {
            return true;
        }
        else {
            return false;
        }
    }

    public static isValidEmailId(value : string ): boolean{
         if (undefined === value || null === value || value.length === 0 )  {
            return false;
        }
        else {
            var emailReg = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return emailReg.test(value);
        }
    }
}