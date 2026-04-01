import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { encrypt } from '@/lib/auth'
import bcrypt from 'bcrypt'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { errors: [{ message: 'Email e senha são obrigatórios' }] },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return NextResponse.json(
        { errors: [{ message: 'Credenciais inválidas' }] },
        { status: 401 }
      )
    }

    let isPasswordValid = false
    
    // First, check if the password matches the plain text one we used in the seed
    if (password === user.password) {
      isPasswordValid = true
    } else {
      // Fallback to bcrypt check, in case they're hashed later
      try {
        isPasswordValid = await bcrypt.compare(password, user.password)
      } catch (e) {
        isPasswordValid = false
      }
    }

    if (!isPasswordValid) {
      return NextResponse.json(
        { errors: [{ message: 'Credenciais inválidas' }] },
        { status: 401 }
      )
    }

    // Gerar o JWT com a biblioteca jose
    const sessionToken = await encrypt({
      id: user.id,
      email: user.email,
      role: user.role,
    })

    const response = NextResponse.json(
      { success: true, user: { id: user.id, email: user.email, name: user.name, role: user.role } },
      { status: 200 }
    )

    // Set HTTPOnly cookie
    response.cookies.set({
      name: 'promptfy_session',
      value: sessionToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24, // 1 day in seconds
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { errors: [{ message: 'Erro interno do servidor' }] },
      { status: 500 }
    )
  }
}
