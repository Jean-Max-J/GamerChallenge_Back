export type ChallengeAttributes = {
    id: number;
    title:string;
    slug: string;
    description: string;
    rules: string;
    creationDate: Date;
    userId: number; // Foreign key vers la table User
    gameId: number // Foreign key vers la table Game
};
