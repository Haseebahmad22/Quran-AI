import { supabase } from '../lib/supabase';
import { Database } from '../types/database.types';

type Conversation = Database['public']['Tables']['chat_conversations']['Row'];
type Message = Database['public']['Tables']['chat_messages']['Row'];

export const chatService = {
  /**
   * Gets all conversations for the current user
   */
  async getConversations(): Promise<{ data: Conversation[] | null; error: Error | null }> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('chat_conversations')
      .select('*')
      .order('updated_at', { ascending: false });

    return { data, error };
  },

  /**
   * Creates a new conversation
   */
  async createConversation(title: string = 'New Conversation'): Promise<{ data: Conversation | null; error: Error | null }> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('chat_conversations')
      .insert({ user_id: user.id, title } as any)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Gets all messages for a specific conversation
   */
  async getMessages(conversationId: string): Promise<{ data: Message[] | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    return { data, error };
  },

  /**
   * Invokes the Edge Function to get a response from the AI
   */
  async sendMessage(conversationId: string, content: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    // First save the user message to the database
    const { error: insertError } = await supabase
      .from('chat_messages')
      .insert({
        conversation_id: conversationId,
        role: 'user',
        content,
      } as any);

    if (insertError) throw insertError;

    // Then call the Edge Function which will query the LLM and insert the assistant's reply
    // The edge function should also update the updated_at timestamp on the conversation
    const { data, error } = await supabase.functions.invoke('chat', {
      body: { conversationId, message: content }
    });

    return { data, error };
  }
};
