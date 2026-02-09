export let initialState =0;

export const reducerfunc = (prevState, action) =>{
    switch (action) {
        case "incre" :
         return prevState + 1;
        case  "decre" :
         return prevState - 1;
        case  "reset" :
         return 0;
    }
};