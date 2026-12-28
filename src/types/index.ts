export type Subject = {
    id: number;
    name: string;
    code: string;
    description?: string | null;
    departmentId: number;
    department?: Department;
    createdAt?: string;
};

export type ListResponse<T = unknown> = {
    data?: T[];
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
};

export type CreateResponse<T = unknown> = {
    data?: T;
};

export type GetOneResponse<T = unknown> = {
    data?: T;
};

declare global {
    interface CloudinaryUploadWidgetResults {
        event: string;
        info: {
            secure_url: string;
            public_id: string;
            delete_token?: string;
            resource_type: string;
            original_filename: string;
        };
    }

    interface CloudinaryWidget {
        open: () => void;
        destroy: (options?: { removeThumbnails?: boolean }) => Promise<void>;
    }

    interface Window {
        cloudinary?: {
            createUploadWidget: (
                options: Record<string, unknown>,
                callback: (
                    error: unknown,
                    result: CloudinaryUploadWidgetResults
                ) => void
            ) => CloudinaryWidget;
        };
    }
}

export interface UploadWidgetValue {
    url: string;
    publicId: string;
}

export interface UploadWidgetProps {
    value?: UploadWidgetValue | null;
    onChange?: (value: UploadWidgetValue | null) => void;
    disabled?: boolean;
}

export enum UserRole {
    STUDENT = "student",
    TEACHER = "teacher",
    ADMIN = "admin",
}

export type User = {
    id: string;
    createdAt: string;
    updatedAt: string;
    email: string;
    name: string;
    role: UserRole;
    image?: string;
    imageCldPubId?: string;
    department?: string;
};

export type Schedule = {
    day: string;
    startTime: string;
    endTime: string;
};

export type Department = {
    id: number;
    code: string;
    name: string;
    description?: string | null;
};

export type ClassDetails = {
    id: number;
    name: string;
    description: string;
    status: "active" | "inactive";
    capacity: number;
    enrolled: number;
    bannerUrl?: string | null;
    bannerCldPubId?: string | null;
    subject?: Pick<Subject, "id" | "name" | "code">;
    teacher?: Pick<User, "id" | "name"> & { email?: string; image?: string };
    department?: Pick<Department, "id" | "name">;
    schedules: Schedule[];
    inviteCode?: string;
    isEnrolled?: boolean;
    students?: Pick<User, "id" | "name" | "email" | "image">[];
};

export type Stats = {
    departments: number;
    subjects: number;
    classes: number;
    teachers: number;
    students: number;
    myClasses: { id: number; name: string }[];
};
