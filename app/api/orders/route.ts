import { NextRequest, NextResponse } from 'next/server';

// This API route will handle online orders
// Future integrations will be added here

export async function POST(request: NextRequest) {
  try {
    const orderData = await request.json();
    
    // Validate order data
    if (!orderData.items || !Array.isArray(orderData.items) || orderData.items.length === 0) {
      return NextResponse.json(
        { error: 'Order must contain at least one item' },
        { status: 400 }
      );
    }
    
    // Calculate total
    const total = orderData.items.reduce((sum: number, item: any) => {
      return sum + (item.price * item.quantity);
    }, 0);
    
    // Future integrations:
    // 1. Validate menu items against current availability
    // 2. Calculate taxes and fees
    // 3. Process payment via Stripe/Square
    // 4. Send order to kitchen display system
    // 5. Send confirmation emails
    // 6. Send SMS updates
    // 7. Integrate with delivery services (DoorDash, Uber Eats)
    // 8. Update inventory levels
    // 9. Generate receipts
    // 10. Track order status
    
    console.log('Order request received:', orderData);
    
    const orderId = `ORD-${Date.now()}`;
    
    // Mock response - in production this would be real data
    const response = {
      success: true,
      orderId,
      message: 'Order received successfully',
      data: {
        id: orderId,
        items: orderData.items,
        total: total.toFixed(2),
        status: 'received',
        estimatedTime: '25-35 minutes',
        createdAt: new Date().toISOString(),
        customerInfo: orderData.customerInfo || null,
      }
    };
    
    return NextResponse.json(response, { status: 201 });
    
  } catch (error) {
    console.error('Order API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  // Future: Get order status or order history
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get('orderId');
  
  if (orderId) {
    // Get order status
    console.log('Getting order status:', orderId);
    
    return NextResponse.json({
      orderId,
      status: 'preparing',
      estimatedTime: '15-20 minutes',
      items: [
        { name: 'Pad Thai', quantity: 1, price: 16 },
        { name: 'Green Curry', quantity: 1, price: 18 }
      ],
      total: '34.00'
    });
  }
  
  return NextResponse.json({ error: 'Order ID required' }, { status: 400 });
}