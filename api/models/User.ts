import mongoose, { Model } from 'mongoose';
import bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';

const SALT_WORK_FACTOR = 10;

export interface UserFields {
    username: string;
    password?: string;
    token: string;
}

export interface UserMethods {
    checkPassword(password: string): Promise<boolean>;
    generateToken(): void;
}

type UserModel = Model<UserFields, {}, UserMethods>;

const UserSchema = new mongoose.Schema<UserFields, UserModel, UserMethods>({
    username: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: async function (value: string): Promise<boolean> {
                const doc = this as mongoose.Document;
                if (!doc.isModified('username')) return true;

                const User = mongoose.model('User');
                const user = await User.findOne({ username: value });
                return !Boolean(user);
            },
            message: 'This user is already registered',
        }
    },
    password: {
        type: String,
        required: true,
    },
    token: {
        type: String,
        required: true,
    }
}, {

    methods: {
        async checkPassword(password: string): Promise<boolean> {
            if (!this.password) return false;
            return bcrypt.compare(password, this.password);
        },
        generateToken(): void {
            this.token = randomUUID();
        }
    }
});

UserSchema.pre('save', async function () {
    const doc = this as mongoose.Document & UserFields;
    if (!doc.isModified('password')) return;

    if (doc.password) {
        const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
        doc.password = await bcrypt.hash(doc.password, salt);
    }
});

UserSchema.set('toJSON', {
    transform: (_doc, ret) => {
        delete ret.password;
        return ret;
    }
});

const User = mongoose.model<UserFields, UserModel>('User', UserSchema);
export default User;