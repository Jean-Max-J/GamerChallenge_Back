export type ChallengeAttributes = {
    id?: number;
    title:string;
    slug: string;
    description: string;
    rules: string;
    creationDate: Date;
    user_id: number; // Foreign key vers la table User
    game_id: number // Foreign key vers la table Game
};
