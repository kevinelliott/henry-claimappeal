import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { getStripe, APPEAL_LETTER_PRICE, PRODUCT_NAME } = await import('@/lib/stripe');
    const stripe = getStripe();
    const body = await req.json();

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `https://${req.headers.get('host')}`;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: PRODUCT_NAME,
              description: 'Personalized insurance appeal letter with legal citations + state external review guide',
            },
            unit_amount: APPEAL_LETTER_PRICE,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${baseUrl}/appeal?session_id={CHECKOUT_SESSION_ID}&data=${encodeURIComponent(body.formData || '')}`,
      cancel_url: `${baseUrl}/analyze`,
      metadata: {
        formData: body.formData || '',
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    if (message.includes('STRIPE_SECRET_KEY')) {
      return NextResponse.json({ error: 'Payment system not yet configured' }, { status: 503 });
    }
    console.error('Stripe error:', err);
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 });
  }
}
