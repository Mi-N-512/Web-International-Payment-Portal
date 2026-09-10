import "dotenv/config";
export function required(name) {
    const value = process.env[name];
    if (!value) throw new Error(`Missing required configuration: ${name}`);
    return value;
}
const secret = required("JWT_SECRET");
if (secret.length < 32) throw new Error("JWT_SECRET must contain at least 32 characters");
