export type UserAttributes = {
    id: number;
    pseudo:string;
    firstname: string;
    lastname: string;
    email: string;
    is_verified: boolean;
    password: string;
    created_at?: Date;
    updated_at?: Date;
};