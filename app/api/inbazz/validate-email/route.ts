import { NextRequest, NextResponse } from 'next/server';

const INBAZZ_API_URL = process.env.INBAZZ_API_URL;
const BEARER_TOKEN = process.env.INBAZZ_BEARER_TOKEN;
const STORE_ID = process.env.INBAZZ_STORE_ID;

export async function POST(request: NextRequest) {
  // Validar variáveis de ambiente
  if (!INBAZZ_API_URL || !BEARER_TOKEN || !STORE_ID) {
    console.error('Variáveis de ambiente INBAZZ não configuradas');
    return NextResponse.json(
      { error: 'Configuração do servidor incompleta' },
      { status: 500 }
    );
  }
  
  try {
    const body = await request.json();
    const { email, token } = body;

    if (!email || !token) {
      return NextResponse.json(
        { error: 'Email e token são obrigatórios' },
        { status: 400 }
      );
    }

    const response = await fetch(`${INBAZZ_API_URL}/register/validate-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${BEARER_TOKEN}`,
        'store-id': STORE_ID,
      },
      body: JSON.stringify({ email, token }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Token inválido' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Erro ao validar token:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
