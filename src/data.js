export const API_KEY = 'AIzaSyDzehq0is65Usl4tahJzCaaEJ-jJ1Lk-pQ';

export const value_converter = (value) => {
    if(value>=1000000)
    {
        return Math.floor(value/1000000)+"M"
    }else if(value>=1000){
        return Math.floor(value/1000)+"K"
    }else{
        return value
    }
}