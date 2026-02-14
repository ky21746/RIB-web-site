import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);

        // Get configuration from query params
        const model = searchParams.get('model') || 'Sport 8.5';
        const material = searchParams.get('material') || 'Hypalon';
        const engine = searchParams.get('engine') || 'Mercury 300HP';

        // Material display names
        const materialNames: Record<string, string> = {
            hypalon: 'Hypalon',
            carbon: 'Carbon Fiber',
            carbonFiber: 'Carbon Fiber',
            kevlar: 'Kevlar Composite',
        };

        // Engine display names
        const engineNames: Record<string, string> = {
            'mercury-300': 'Mercury 300HP',
            'yamaha-425': 'Yamaha 425HP',
            'twin-350': 'Twin 350HP',
        };

        const displayMaterial = materialNames[material] || material;
        const displayEngine = engineNames[engine] || engine;

        return new ImageResponse(
            (
                <div
                    style={{
                        height: '100%',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#FBFBFD',
                        backgroundImage: 'linear-gradient(135deg, #0A2540 0%, #1E3A5F 100%)',
                        padding: '60px',
                    }}
                >
                    {/* Logo/Brand */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '40px',
                        }}
                    >
                        <div
                            style={{
                                fontSize: '48px',
                                fontWeight: '300',
                                color: '#FBFBFD',
                                letterSpacing: '0.05em',
                            }}
                        >
                            LUXURY RIB
                        </div>
                    </div>

                    {/* Boat Illustration */}
                    <div
                        style={{
                            display: 'flex',
                            width: '600px',
                            height: '300px',
                            backgroundColor: 'rgba(251, 251, 253, 0.1)',
                            borderRadius: '32px',
                            border: '2px solid rgba(251, 251, 253, 0.2)',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '40px',
                            backdropFilter: 'blur(10px)',
                        }}
                    >
                        {/* Simple boat icon */}
                        <svg
                            width="200"
                            height="100"
                            viewBox="0 0 200 100"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M20 60 L180 60 L170 80 L30 80 Z"
                                fill="#FBFBFD"
                                opacity="0.9"
                            />
                            <path
                                d="M40 40 L160 40 L150 60 L50 60 Z"
                                fill="#4A90E2"
                                opacity="0.8"
                            />
                            <rect
                                x="80"
                                y="20"
                                width="40"
                                height="20"
                                fill="#FBFBFD"
                                opacity="0.9"
                            />
                        </svg>
                    </div>

                    {/* Configuration Details */}
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '16px',
                        }}
                    >
                        <div
                            style={{
                                fontSize: '36px',
                                fontWeight: '300',
                                color: '#FBFBFD',
                                textAlign: 'center',
                            }}
                        >
                            {model} • {displayMaterial} • {displayEngine}
                        </div>
                        <div
                            style={{
                                fontSize: '24px',
                                fontWeight: '300',
                                color: 'rgba(251, 251, 253, 0.7)',
                                textAlign: 'center',
                            }}
                        >
                            Your Perfect Configuration
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div
                        style={{
                            marginTop: '40px',
                            fontSize: '20px',
                            fontWeight: '300',
                            color: 'rgba(251, 251, 253, 0.6)',
                        }}
                    >
                        Configure yours at luxuryrib.com
                    </div>
                </div>
            ),
            {
                width: 1200,
                height: 630,
            }
        );
    } catch (error) {
        console.error('OG Image generation error:', error);
        return new Response('Failed to generate image', { status: 500 });
    }
}
