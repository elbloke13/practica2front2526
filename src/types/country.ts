

export type Country = {
    capital:      string[];
    subregion:    string;
    name:         Name;
    currencies:{
        [key: string]: {
            name: string;
            symbol: string;
        }
    };
    languages: {
        [key: string]: string
    };
    flags:        Flags;
    population: number;
    flag: string;
}


type Name = {
    common: string;
    official: string;
}

//Object.keys(x).map(key=> p {languagues[key]})
type Flags = {
    png: string;
}

