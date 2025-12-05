import { NextRequest } from 'next/server';
import { randomlyUpdateThreatLevel } from '@/shared/store/yokai-store';

export const dynamic = 'force-dynamic'; // Disable Next.js caching for this route

export async function GET(request: NextRequest) {
  // Create a readable stream for Server-Sent Events
  const stream = new ReadableStream({
    start(controller) {
      // Send initial event
      controller.enqueue(
        new TextEncoder().encode(`data: ${JSON.stringify({
          type: 'init',
          message: 'SSE connection established'
        })}\n\n`)
      );

      // Set up interval to send random threat level updates every 5 seconds
      const interval = setInterval(async () => {
        try {
          const updatedYokai = randomlyUpdateThreatLevel();

          if (updatedYokai) {
            const event = `data: ${JSON.stringify({
              type: 'threatLevelUpdate',
              yokai: updatedYokai
            })}\n\n`;

            controller.enqueue(new TextEncoder().encode(event));
          }
        } catch (error) {
          console.error('Error sending SSE event:', error);

          const errorEvent = `data: ${JSON.stringify({
            type: 'error',
            message: 'Error updating threat level'
          })}\n\n`;

          controller.enqueue(new TextEncoder().encode(errorEvent));
        }
      }, 5000); // 5 seconds

      // Properly handle connection close
      const onClose = () => {
        console.log('SSE connection closed');
        clearInterval(interval);
        controller.close();
      };

      // The cancel function is part of the ReadableStream interface
    },

    cancel() {
      // Cleanup when stream is cancelled
      console.log('SSE stream cancelled');
    }
  });

  // Return the response with appropriate headers for SSE
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
    },
  });
}