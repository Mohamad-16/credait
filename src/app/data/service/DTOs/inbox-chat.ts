    export class Name {
        firstName: string;
        lastName: string;
    }

    export class CreatedBy {
        id: string;
        name: Name;
    }

    export class Company {
        id: string;
        companyName: string;
    }

    export class UserDoc {
        id: string;
        name: Name;
    }

    export class From {
        id: string;
        name: Name;
        companyName: string;
    }

    export class Message {
        from: From;
        message: string;
    }

    export class Chat {
        type: string;
        id: string;
        notificationId: string;
        cDate: string;
        createdBy: CreatedBy;
        uDate: string;
        searchId: string;
        company: Company;
        userDoc: UserDoc;
        status: string;
        messages: Message[];
    }

    export class RootObjectChat {
        statusCode: number;
        message: string;
        chat: Chat;
    }

     export class sendChat {
         notificationId: string;
         searchId: string;
         userDoc: UserDoc;
         createdBy: CreatedBy;
         messages:Array<Message>=[];
         osType: string;
     }



 

