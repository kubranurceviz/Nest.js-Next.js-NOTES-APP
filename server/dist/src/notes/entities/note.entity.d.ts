import { User } from '../../users/entities/user.entity';
export declare class Note {
    id: number;
    user_id: number;
    title: string;
    content: string;
    created_at: Date;
    user: User;
}
