import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation, useRoute} from '@react-navigation/native';
import {format} from 'date-fns';

import {useAuth} from '@/contexts/AuthContext';
import {useSocket} from '@/contexts/SocketContext';
import {colors} from '@/theme/colors';
import {ChatMessage} from '@/types';

const ChatScreen: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigation = useNavigation();
  const route = useRoute();
  const {user} = useAuth();
  const {socket, emitChatMessage, onChatMessage} = useSocket();
  
  const flatListRef = useRef<FlatList>(null);
  const bookingId = (route.params as any)?.bookingId || '';

  useEffect(() => {
    // Load existing messages
    loadMessages();
    
    // Listen for new messages
    const unsubscribe = onChatMessage((message: ChatMessage) => {
      if (message.bookingId === bookingId) {
        setMessages(prev => [...prev, message]);
        scrollToBottom();
      }
    });

    return unsubscribe;
  }, [bookingId]);

  const loadMessages = async () => {
    try {
      setIsLoading(true);
      // Load messages from API
      // const response = await apiClient.get(`/chat/${bookingId}`);
      // setMessages(response.data.data || []);
      
      // Mock data for demo
      setMessages([
        {
          id: '1',
          bookingId,
          senderId: 'worker1',
          senderType: 'worker',
          message: 'Hi! I\'m on my way to your location.',
          messageType: 'text',
          timestamp: new Date(Date.now() - 300000).toISOString(),
          isRead: true,
        },
        {
          id: '2',
          bookingId,
          senderId: user?.id || 'customer1',
          senderType: 'customer',
          message: 'Great! I\'ll be waiting.',
          messageType: 'text',
          timestamp: new Date(Date.now() - 240000).toISOString(),
          isRead: true,
        },
      ]);
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !user) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      bookingId,
      senderId: user.id,
      senderType: user.roles[0]?.name as any,
      message: newMessage.trim(),
      messageType: 'text',
      timestamp: new Date().toISOString(),
      isRead: false,
    };

    // Add to local state immediately
    setMessages(prev => [...prev, message]);
    
    // Send via socket
    emitChatMessage(message);
    
    // Clear input
    setNewMessage('');
    
    // Scroll to bottom
    scrollToBottom();
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({animated: true});
    }, 100);
  };

  const renderMessage = ({item}: {item: ChatMessage}) => {
    const isOwnMessage = item.senderId === user?.id;
    const messageTime = format(new Date(item.timestamp), 'HH:mm');

    return (
      <View style={[
        styles.messageContainer,
        isOwnMessage ? styles.ownMessage : styles.otherMessage,
      ]}>
        <View style={[
          styles.messageBubble,
          isOwnMessage ? styles.ownBubble : styles.otherBubble,
        ]}>
          <Text style={[
            styles.messageText,
            isOwnMessage ? styles.ownMessageText : styles.otherMessageText,
          ]}>
            {item.message}
          </Text>
          <Text style={[
            styles.messageTime,
            isOwnMessage ? styles.ownMessageTime : styles.otherMessageTime,
          ]}>
            {messageTime}
          </Text>
        </View>
      </View>
    );
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <Icon name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>
      <View style={styles.headerInfo}>
        <Text style={styles.headerTitle}>Chat</Text>
        <Text style={styles.headerSubtitle}>Booking #{bookingId.slice(0, 8)}</Text>
      </View>
      <TouchableOpacity style={styles.callButton}>
        <Icon name="phone" size={24} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );

  const renderInputArea = () => (
    <View style={styles.inputContainer}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.textInput}
          placeholder="Type a message..."
          placeholderTextColor={colors.textTertiary}
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            newMessage.trim() ? styles.sendButtonActive : styles.sendButtonInactive,
          ]}
          onPress={sendMessage}
          disabled={!newMessage.trim()}
        >
          <Icon 
            name="send" 
            size={20} 
            color={newMessage.trim() ? colors.textOnPrimary : colors.textTertiary} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      
      <KeyboardAvoidingView 
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          style={styles.messagesList}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={scrollToBottom}
        />
        
        {renderInputArea()}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surfaceVariant,
  },
  content: {
    flex: 1,
  },
  messagesList: {
    flex: 1,
    backgroundColor: colors.surfaceVariant,
  },
  messagesContent: {
    paddingVertical: 16,
  },
  messageContainer: {
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  ownMessage: {
    alignItems: 'flex-end',
  },
  otherMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
  },
  ownBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  ownMessageText: {
    color: colors.textOnPrimary,
  },
  otherMessageText: {
    color: colors.text,
  },
  messageTime: {
    fontSize: 12,
    marginTop: 4,
  },
  ownMessageTime: {
    color: colors.textOnPrimary,
    opacity: 0.8,
    alignSelf: 'flex-end',
  },
  otherMessageTime: {
    color: colors.textSecondary,
    alignSelf: 'flex-start',
  },
  inputContainer: {
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.surface,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  sendButtonActive: {
    backgroundColor: colors.primary,
  },
  sendButtonInactive: {
    backgroundColor: colors.disabled,
  },
});

export default ChatScreen;
