import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
interface AuthenticatedRequest {
    user: {
        id: number;
        email: string;
    };
}
export declare class NotesController {
    private readonly notesService;
    constructor(notesService: NotesService);
    create(createNoteDto: CreateNoteDto, req: AuthenticatedRequest): Promise<import("./entities/note.entity").Note>;
    findAll(req: AuthenticatedRequest): Promise<import("./entities/note.entity").Note[]>;
    findOne(id: string, req: AuthenticatedRequest): Promise<import("./entities/note.entity").Note>;
    update(id: string, updateNoteDto: UpdateNoteDto, req: AuthenticatedRequest): Promise<import("./entities/note.entity").Note>;
    remove(id: string, req: AuthenticatedRequest): Promise<void>;
}
export {};
