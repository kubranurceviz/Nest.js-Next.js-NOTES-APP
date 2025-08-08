import { Note } from '../../notes/entities/note.entity';
export declare class User {
    id: number;
    email: string;
    password: string;
    created_at: Date;
    notes: Note[];
}
