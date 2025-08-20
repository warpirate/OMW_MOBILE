import React, {createContext, useContext, useEffect, useState, ReactNode} from 'react';
import {io, Socket} from 'socket.io-client';
import {ApiResponse, SocketEvents, Booking, ChatMessage, Location} from '@/types';
import {useAuth} from './AuthContext';
import {apiClient} from '@/services/apiClient';
import Config from 'react-native-config';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  connect: () => void;
  disconnect: () => void;
  joinRoom: (roomId: string) => void;
  leaveRoom: (roomId: string) => void;
  emitLocationUpdate: (location: Location) => void;
  emitChatMessage: (message: ChatMessage) => void;
  onBookingUpdate: (callback: (booking: Booking) => void) => () => void;
  onLocationUpdate: (callback: (data: any) => void) => () => void;
  onChatMessage: (callback: (message: ChatMessage) => void) => () => void;
  onWorkerAssigned: (callback: (data: any) => void) => () => void;
  onBookingStatusChanged: (callback: (data: any) => void) => () => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

interface SocketProviderProps {
  children: ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({children}) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const {user, isAuthenticated} = useAuth();

  const SOCKET_URL = Config.SOCKET_URL || 'http://localhost:5050';

  useEffect(() => {
    if (isAuthenticated && user) {
      connect();
    } else {
      disconnect();
    }

    return () => {
      disconnect();
    };
  }, [isAuthenticated, user]);

  const connect = () => {
    if (socket?.connected) {
      return;
    }

    console.log('🔌 Connecting to socket server...');

    const newSocket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      auth: {
        userId: user?.id,
        userType: user?.roles[0]?.name,
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    // Connection events
    newSocket.on('connect', () => {
      console.log('✅ Socket connected:', newSocket.id);
      setIsConnected(true);
      
      // Join user-specific room
      if (user) {
        newSocket.emit('join-user-room', user.id);
      }
    });

    newSocket.on('disconnect', (reason) => {
      console.log('❌ Socket disconnected:', reason);
      setIsConnected(false);
    });

    newSocket.on('connect_error', (error) => {
      console.error('🔌 Socket connection error:', error);
      setIsConnected(false);
    });

    newSocket.on('reconnect', (attemptNumber) => {
      console.log('🔄 Socket reconnected after', attemptNumber, 'attempts');
      setIsConnected(true);
    });

    newSocket.on('reconnect_failed', () => {
      console.error('❌ Socket reconnection failed');
      setIsConnected(false);
    });

    // Custom event handlers
    setupEventHandlers(newSocket);

    setSocket(newSocket);
  };

  const disconnect = () => {
    if (socket) {
      console.log('🔌 Disconnecting socket...');
      socket.disconnect();
      setSocket(null);
      setIsConnected(false);
    }
  };

  const setupEventHandlers = (socket: Socket) => {
    // Handle booking updates
    socket.on('booking-update', (booking: Booking) => {
      console.log('📋 Booking update received:', booking);
      // This will be handled by individual components via onBookingUpdate
    });

    // Handle location updates
    socket.on('location-update', (data: any) => {
      console.log('📍 Location update received:', data);
      // This will be handled by individual components via onLocationUpdate
    });

    // Handle chat messages
    socket.on('chat-message', (message: ChatMessage) => {
      console.log('💬 Chat message received:', message);
      // This will be handled by individual components via onChatMessage
    });

    // Handle worker assignment
    socket.on('worker-assigned', (data: any) => {
      console.log('👷 Worker assigned:', data);
      // This will be handled by individual components via onWorkerAssigned
    });

    // Handle booking status changes
    socket.on('booking-status-changed', (data: any) => {
      console.log('🔄 Booking status changed:', data);
      // This will be handled by individual components via onBookingStatusChanged
    });

    // Handle general notifications
    socket.on('notification', (notification: any) => {
      console.log('🔔 Notification received:', notification);
      // Handle real-time notifications
    });
  };

  const joinRoom = (roomId: string) => {
    if (socket?.connected) {
      socket.emit('join-room', roomId);
      console.log('🏠 Joined room:', roomId);
    }
  };

  const leaveRoom = (roomId: string) => {
    if (socket?.connected) {
      socket.emit('leave-room', roomId);
      console.log('🚪 Left room:', roomId);
    }
  };

  const emitLocationUpdate = (location: Location) => {
    if (socket?.connected && user) {
      socket.emit('location-update', {
        userId: user.id,
        userType: user.roles[0]?.name,
        location,
        timestamp: new Date().toISOString(),
      });
    }
  };

  const emitChatMessage = (message: ChatMessage) => {
    if (socket?.connected) {
      socket.emit('chat-message', message);
    }
  };

  // Event listener helpers
  const onBookingUpdate = (callback: (booking: Booking) => void) => {
    if (socket) {
      socket.on('booking-update', callback);
      
      // Return cleanup function
      return () => {
        socket.off('booking-update', callback);
      };
    }
    return () => {};
  };

  const onLocationUpdate = (callback: (data: any) => void) => {
    if (socket) {
      socket.on('location-update', callback);
      
      return () => {
        socket.off('location-update', callback);
      };
    }
    return () => {};
  };

  const onChatMessage = (callback: (message: ChatMessage) => void) => {
    if (socket) {
      socket.on('chat-message', callback);
      
      return () => {
        socket.off('chat-message', callback);
      };
    }
    return () => {};
  };

  const onWorkerAssigned = (callback: (data: any) => void) => {
    if (socket) {
      socket.on('worker-assigned', callback);
      
      return () => {
        socket.off('worker-assigned', callback);
      };
    }
    return () => {};
  };

  const onBookingStatusChanged = (callback: (data: any) => void) => {
    if (socket) {
      socket.on('booking-status-changed', callback);
      
      return () => {
        socket.off('booking-status-changed', callback);
      };
    }
    return () => {};
  };

  const contextValue: SocketContextType = {
    socket,
    isConnected,
    connect,
    disconnect,
    joinRoom,
    leaveRoom,
    emitLocationUpdate,
    emitChatMessage,
    onBookingUpdate,
    onLocationUpdate,
    onChatMessage,
    onWorkerAssigned,
    onBookingStatusChanged,
  };

  return (
    <SocketContext.Provider value={contextValue}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = (): SocketContextType => {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};
