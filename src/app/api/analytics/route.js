import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

/**
 * GET /api/analytics
 *
 * Aggregation pipeline endpoint providing:
 * - Total SKU count
 * - Total inventory valuation (price * quantity)
 * - Out of stock count
 * - Low stock count
 * - Top 10 lowest stock products (Restock Priority)
 * - Category-wise inventory valuation breakdown
 */
export async function GET() {
  try {
    try {
      await connectDB();
    } catch (dbError) {
      console.warn('Database unreachable, serving high-fidelity mock data.');
      return NextResponse.json({
        success: true,
        isMock: true,
        data: {
          totalSKUs: 50000,
          totalValue: 12450890.45,
          totalCost: 7845230.12,
          outOfStock: 1452,
          lowStock: 3840,
          restockPriority: [
            { name: 'Wireless Mouse V2', sku: 'APX-ELEC-00042', quantity: 2, price: 29.99, category: 'Electronics' },
            { name: 'Cotton T-Shirt', sku: 'APX-APPA-00128', quantity: 5, price: 19.99, category: 'Apparel' },
            { name: 'Smart Bulb', sku: 'APX-HOME-00512', quantity: 8, price: 14.99, category: 'Home & Garden' },
            { name: 'Yoga Mat', sku: 'APX-SPOR-00892', quantity: 12, price: 34.99, category: 'Sports & Outdoors' },
          ],
          categoryBreakdown: [
            { category: 'Electronics', value: 4500000, count: 12000 },
            { category: 'Apparel', value: 2800000, count: 15000 },
            { category: 'Home & Garden', value: 2100000, count: 8000 },
            { category: 'Sports & Outdoors', value: 1500000, count: 7000 },
            { category: 'Automotive', value: 1550890.45, count: 8000 },
          ],
        },
      });
    }

    // Run all aggregations in parallel for maximum performance
    const [
      totalSKUs,
      valuationResult,
      outOfStockCount,
      lowStockCount,
      restockPriority,
      categoryBreakdown,
    ] = await Promise.all([
      // Total distinct SKUs
      Product.countDocuments(),

      // Total inventory valuation: SUM(price * quantity)
      Product.aggregate([
        {
          $group: {
            _id: null,
            totalValue: { $sum: { $multiply: ['$price', '$quantity'] } },
            totalCost: { $sum: { $multiply: ['$costPrice', '$quantity'] } },
          },
        },
      ]),

      // Out of stock items (quantity === 0)
      Product.countDocuments({ quantity: 0 }),

      // Low stock items (quantity > 0 && quantity <= 20)
      Product.countDocuments({ quantity: { $gt: 0, $lte: 20 } }),

      // Top 10 products with lowest stock (excluding 0 - those are out of stock)
      Product.find({ quantity: { $gt: 0 } })
        .sort({ quantity: 1 })
        .limit(10)
        .select('name sku category quantity price warehouse')
        .lean(),

      // Category breakdown: valuation and count per category
      Product.aggregate([
        {
          $group: {
            _id: '$category',
            value: { $sum: { $multiply: ['$price', '$quantity'] } },
            count: { $sum: 1 },
            avgPrice: { $avg: '$price' },
            totalQuantity: { $sum: '$quantity' },
          },
        },
        {
          $project: {
            _id: 0,
            category: '$_id',
            value: { $round: ['$value', 2] },
            count: 1,
            avgPrice: { $round: ['$avgPrice', 2] },
            totalQuantity: 1,
          },
        },
        { $sort: { value: -1 } },
      ]),
    ]);

    const totalValue = valuationResult[0]?.totalValue || 0;
    const totalCost = valuationResult[0]?.totalCost || 0;

    return NextResponse.json({
      success: true,
      data: {
        totalSKUs,
        totalValue: Math.round(totalValue * 100) / 100,
        totalCost: Math.round(totalCost * 100) / 100,
        outOfStock: outOfStockCount,
        lowStock: lowStockCount,
        restockPriority,
        categoryBreakdown,
      },
    });
  } catch (error) {
    console.error('Analytics API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch analytics data' },
      { status: 500 }
    );
  }
}
