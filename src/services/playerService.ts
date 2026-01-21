//Player info and data here also define interface

interface Player{
    id: number,                //Unique identifier
    name: string,              //Player's display name
    wins: number,              //Total wins
    losses: number,             //Total losses
    totalScore: number,        //Cumulative score across all games
}

const players: Player[] = [
    
    {
        id: 1,              
        name: "ShadowStrike",              
        wins: 15,             
        losses: 5,            
        totalScore: 28500,
    },

    {
        id: 2,               
        name: "NoobMaster",              
        wins: 3,              
        losses: 12,        
        totalScore: 4200,
    },

    {
        id: 3,               
        name: "ProGamer99",              
        wins: 0,  
        losses: 0,            
        totalScore: 0,
    },
];