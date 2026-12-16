import { NextResponse } from 'next/server';

function buildHistory(uptimePercentage: number, days = 60): ('operational' | 'degraded')[] {
  const degradedDays = uptimePercentage < 99.95 ? 1 : 0;
  return Array.from({ length: days }, (_, idx) =>
    degradedDays > 0 && idx === days - 12 ? 'degraded' : 'operational'
  );
}

export async function GET() {
  const services = [
    {
      id: '1',
      name: 'Core API Gateway',
      description: 'Public REST & GraphQL Endpoints',
      status: 'operational' as const,
      uptimePercentage: 99.98,
      history: buildHistory(99.98),
    },
    {
      id: '2',
      name: 'Authentication & SSO',
      description: 'OAuth2 and Session Management',
      status: 'operational' as const,
      uptimePercentage: 100.0,
      history: buildHistory(100.0),
    },
    {
      id: '3',
      name: 'Database Clusters',
      description: 'Primary PostgreSQL & Read Replicas',
      status: 'operational' as const,
      uptimePercentage: 99.95,
      history: buildHistory(99.95),
    },
    {
      id: '4',
      name: 'Real-time WebSocket Service',
      description: 'Streaming events & subscriptions',
      status: 'operational' as const,
      uptimePercentage: 99.89,
      history: buildHistory(99.89),
    },
  ];

  const incidents = [
    {
      id: 'inc-1',
      title: 'Elevated Latency in WebSocket Ingestion',
      status: 'resolved' as const,
      createdAt: '2026-08-10',
      updates: [
        { time: 'Aug 10, 14:32 UTC', text: 'Issue resolved. All connections restored to nominal latency levels.' },
        { time: 'Aug 10, 14:15 UTC', text: 'Identified database connection pool saturation. Applying pod restart.' },
        { time: 'Aug 10, 14:02 UTC', text: 'Investigating reports of delayed message delivery.' },
      ],
    },
  ];

  return NextResponse.json(
    {
      status: 'operational',
      updated_at: new Date().toISOString(),
      services,
      incidents,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
      },
    }
  );
}
