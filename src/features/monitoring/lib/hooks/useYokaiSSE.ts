import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Yokai } from '@/shared/types/yokai';

interface SSEState {
  isConnected: boolean;
  lastUpdate: Date | null;
}

export const useYokaiSSE = () => {
  const queryClient = useQueryClient();
  const [state, setState] = useState<SSEState>({
    isConnected: false,
    lastUpdate: null,
  });

  useEffect(() => {
    let eventSource: EventSource;
    let reconnectTimeout: NodeJS.Timeout;
    let reconnectAttempts = 0;
    const maxReconnectAttempts = 5;

    const connect = () => {
      eventSource = new EventSource('/api/events/yokai-updates');

      eventSource.onopen = () => {
        console.log('SSE connection established');
        setState(prev => ({ ...prev, isConnected: true }));
        reconnectAttempts = 0; // Reset attempts on successful connection
      };

      eventSource.onmessage = (event) => {
        try {
          const eventData = JSON.parse(event.data);

          if (eventData.type === 'init') {
            // Connection established
            setState(prev => ({ ...prev, isConnected: true }));
          } else if (eventData.type === 'threatLevelUpdate' && eventData.yokai) {
            // Update the specific yokai in the cache
            queryClient.setQueryData(['yokai'], (oldYokai: Yokai[] | undefined) => {
              if (!oldYokai) return oldYokai;

              return oldYokai.map(yokai =>
                yokai.id === eventData.yokai.id
                  ? {
                      ...yokai,
                      threatLevel: eventData.yokai.threatLevel,
                      updatedAt: eventData.yokai.updatedAt
                    }
                  : yokai
              );
            });

            setState(prev => ({ ...prev, lastUpdate: new Date() }));
          } else if (eventData.type === 'error') {
            console.error('SSE error:', eventData.message);
          }
        } catch (error) {
          console.error('Error parsing SSE event:', error);
        }
      };

      eventSource.onerror = (error) => {
        console.error('SSE connection error:', error);
        setState(prev => ({ ...prev, isConnected: false }));

        // Close the current connection
        eventSource.close();

        // Attempt to reconnect with exponential backoff
        if (reconnectAttempts < maxReconnectAttempts) {
          reconnectAttempts++;
          const delay = Math.min(1000 * Math.pow(2, reconnectAttempts), 30000); // Max 30 seconds

          console.log(`Attempting to reconnect in ${delay}ms (attempt ${reconnectAttempts}/${maxReconnectAttempts})`);

          reconnectTimeout = setTimeout(() => {
            connect();
          }, delay);
        } else {
          console.error('Max reconnection attempts reached. Please refresh the page.');
        }
      };
    };

    // Initial connection
    connect();

    // Cleanup function to close the connection when component unmounts
    return () => {
      if (eventSource) {
        eventSource.close();
      }
      if (reconnectTimeout) {
        clearTimeout(reconnectTimeout);
      }
    };
  }, [queryClient]);

  return state;
};