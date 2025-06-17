export type CommentAttributes = {
    id?: number;
    user_id: number;
    challenge_id: number;
    created_at?: Date;
    content: string;
};