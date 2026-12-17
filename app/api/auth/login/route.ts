import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { createSession } from "@/lib/auth";
import { z } from "zod";

const schema = z.object({
  username: z.string().min(3),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = schema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { message: "Input tidak valid" },
        { status: 400 }
      );
    }

    const { username, password } = result.data;
    const [rows] = await db.execute(
      `SELECT id, nama, username, password, role, status
       FROM users WHERE username = ? LIMIT 1`,
      [username]
    );

    if (!Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json(
        { message: "Username atau password salah" },
        { status: 401 }
      );
    }

    const user = rows[0] as {
      id: number;
      nama: string;
      username: string;
      password: string;
      role: string;
      status: string;
    };

    const valid = await bcrypt.compare(password, user.password);
    if (!valid || user.status !== "aktif") {
      return NextResponse.json(
        { message: "Username atau password salah" },
        { status: 401 }
      );
    }

    if (
      user.role !== "admin" &&
      user.role !== "petugas" &&
      user.role !== "anggota"
    ) {
      return NextResponse.json(
        { message: "Username atau password salah" },
        { status: 401 }
      );
    }

    await createSession({
      userId: user.id,
      username: user.username,
      role: user.role,
    });

    return NextResponse.json({
      message: "Login berhasil",
      role: user.role,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
