import { NextResponse } from 'next/server';

export async function POST() {
    try {
        const response = NextResponse.json(
            { success: true, message: 'Logout bem-sucedido.' },
            { status: 200 }
        );

        // Remove o cookie HttpOnly limpando o maxAge/expires
        response.cookies.set({
            name: 'promptfy_session',
            value: '',
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 0, // Invalida o cookie imediatamente
        });

        return response;
    } catch (error) {
        console.error('Logout error:', error);
        return NextResponse.json(
            { errors: [{ message: 'Erro interno do servidor ao tentar deslogar.' }] },
            { status: 500 }
        );
    }
}
