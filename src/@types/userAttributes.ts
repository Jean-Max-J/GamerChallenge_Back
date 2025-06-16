export type UserAttributes = {
    id?: number;
    username:string;
    firstname: string;
    lastname: string;
    avatar: string;
    email: string;
    is_verified: boolean;
    verificationToken: string;
    password: string;
    created_at?: Date;
    updated_at?: Date;
};