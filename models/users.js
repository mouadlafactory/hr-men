import { pool } from '../config/connect-db.js';

export class User {
    constructor(userData) {
        this.firstName = userData.firstName;
        this.lastName = userData.lastName;
        this.email = userData.email?.toLowerCase();
        this.phone = userData.phone;
        this.position = userData.position;
        this.experience = userData.experience;
        this.currentCompany = userData.currentCompany || null;
        this.motivation = userData.motivation || null;
    }

    // Create a new user
    async save() {
        try {
            const query = `
                INSERT INTO users (first_name, last_name, email, phone, position, experience, current_company, motivation)
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
                RETURNING *
            `;
            
            const values = [
                this.firstName,
                this.lastName,
                this.email,
                this.phone,
                this.position,
                this.experience,
                this.currentCompany,
                this.motivation
            ];

            const result = await pool.query(query, values);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Find user by email
    static async findByEmail(email) {
        try {
            const query = 'SELECT * FROM users WHERE email = $1';
            const result = await pool.query(query, [email.toLowerCase()]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Get all users
    static async findAll() {
        try {
            const query = 'SELECT * FROM users ORDER BY created_at DESC';
            const result = await pool.query(query);
            return result.rows;
        } catch (error) {
            throw error;
        }
    }

    // Find user by ID
    static async findById(id) {
        try {
            const query = 'SELECT * FROM users WHERE id = $1';
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Update user
    static async updateById(id, updateData) {
        try {
            const fields = [];
            const values = [];
            let paramCount = 1;

            for (const [key, value] of Object.entries(updateData)) {
                if (value !== undefined) {
                    fields.push(`${key} = $${paramCount}`);
                    values.push(value);
                    paramCount++;
                }
            }

            fields.push(`updated_at = CURRENT_TIMESTAMP`);
            values.push(id);

            const query = `
                UPDATE users 
                SET ${fields.join(', ')}
                WHERE id = $${paramCount}
                RETURNING *
            `;

            const result = await pool.query(query, values);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Delete user
    static async deleteById(id) {
        try {
            const query = 'DELETE FROM users WHERE id = $1 RETURNING *';
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    }
}

export default User;
