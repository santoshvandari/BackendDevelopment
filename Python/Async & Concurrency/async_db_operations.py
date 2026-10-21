import asyncio
import os
import sys
import asyncpg
from dotenv import load_dotenv

load_dotenv()


async def get_database_connection():
    try:
        database_url = os.getenv("DATABASE_URL")
        if not database_url:
            raise ValueError(".env is missing DATABASE_URL value.")
        return await asyncpg.connect(database_url)
    except Exception as e:
        print(f"Connection Error: {e}")
        sys.exit(1)


async def create_user(conn, name: str, email: str, password: str):
    query = """
        INSERT INTO "User" (name, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, name, email
    """
    row = await conn.fetchrow(query, name, email, password)
    return dict(row) if row else None


async def get_all_users(conn):
    query = 'SELECT * FROM "User"'
    rows = await conn.fetch(query)
    return [dict(row) for row in rows]


async def get_user_by_id(conn, user_id: str):
    query = 'SELECT * FROM "User" WHERE id = $1'
    row = await conn.fetchrow(query, user_id)
    return dict(row) if row else None


async def update_user_name(conn, user_id: str, new_name: str):
    query = """
        UPDATE "User"
        SET name = $1
        WHERE id = $2
        RETURNING id, name, email
    """
    row = await conn.fetchrow(query, new_name, user_id)
    return dict(row) if row else None


async def delete_user(conn, user_id: str):
    query = 'DELETE FROM "User" WHERE id = $1'
    status = await conn.execute(query, user_id)
    return status  # Returns 'DELETE 1' if a row was deleted


async def main():
    conn = None
    try:
        conn = await get_database_connection()
        print("Connected to database successfully.\n")

        print(" 1. CREATE USER ")
        new_user = await create_user(
            conn, name="Test User", email="test@dev.com", password="securepassword"
        )
        print(f"Created User: {new_user}\n")
        user_id = new_user["id"]

        print(" 2. READ ALL USERS ")
        all_users = await get_all_users(conn)
        print(f"Total Users Found: {len(all_users)}")
        print(f"First User Record: {all_users[0]}\n")

        print(" 3. READ SINGLE USER ")
        user = await get_user_by_id(conn, user_id)
        print(f"Fetched User: {user}\n")

        print(" 4. UPDATE USER ")
        updated_user = await update_user_name(conn, user_id, "Updated Test User")
        print(f"Updated User: {updated_user}\n")

        print(" 5. DELETE USER ")
        delete_status = await delete_user(conn, user_id)
        print(f"Delete Status: {delete_status}\n")

    except Exception as ex:
        print(f"ERROR: {ex}")
    finally:
        if conn:
            await conn.close()
            print("Database connection closed.")


if __name__ == "__main__":
    asyncio.run(main())
