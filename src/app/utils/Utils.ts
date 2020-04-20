/**
 * Created by hmspl on 16/2/17.
 */
declare var jQuery :any;
export  class  Utils{
    public static  cleanObject<T>(obj: T): T{
        Object.keys(obj).forEach(key =>{
            if((typeof(obj[key]) === 'boolean' ||
                typeof(obj[key]) === 'number' )){
                return;
            }
            if( !obj[key] ||
                jQuery.isEmptyObject(obj[key])
            ){
                delete obj[key];
            }
            else if(typeof (obj[key]) === 'object'){
                Utils.cleanObject(obj[key]);
            }
        });
        return obj;
    }
}