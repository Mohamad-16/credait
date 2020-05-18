import { Injectable , EventEmitter} from '@angular/core';


@Injectable({
    providedIn:"root"
})
export class SharedNavigate
{

    receivedFilter: EventEmitter<string>;

    constructor() {
        this.receivedFilter = new EventEmitter<string>();
    }

    raiseEvent(subHeaderProfileValue: string): void {
        
        this.receivedFilter.emit(subHeaderProfileValue);
    }
    
}