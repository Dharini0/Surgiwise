import React, { useState } from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import { mockMessages } from '@/data/mockData';
import { Send } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const DoctorMessages: React.FC = () => {
  const { user } = useAuth();
  const [selectedContact, setSelectedContact] = useState<string | null>('p1');
  const [newMessage, setNewMessage] = useState('');

  // Get unique contacts
  const contacts = Array.from(new Set(mockMessages.map(m => m.senderId === user?.id ? m.receiverId : m.senderId)))
    .map(cId => {
      const msg = mockMessages.find(m => m.senderId === cId || m.receiverId === cId);
      return { id: cId, name: msg?.senderId === cId ? msg.senderName : msg?.receiverName || 'Unknown' };
    });

  const conversationMessages = mockMessages.filter(
    m => (m.senderId === selectedContact || m.receiverId === selectedContact)
  );

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold text-foreground">Communication Center</h1>

      <div className="grid lg:grid-cols-3 gap-6" style={{ minHeight: '500px' }}>
        {/* Contacts */}
        <div className="card-medical p-0 overflow-hidden lg:col-span-1">
          <div className="p-4 border-b border-border">
            <h3 className="font-bold text-foreground text-sm">Conversations</h3>
          </div>
          <div className="divide-y divide-border">
            {contacts.map(c => (
              <button key={c.id} onClick={() => setSelectedContact(c.id)}
                className={`w-full text-left px-4 py-3 transition-colors ${selectedContact === c.id ? 'bg-primary/5' : 'hover:bg-muted/50'}`}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                    {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {mockMessages.filter(m => m.senderId === c.id || m.receiverId === c.id).slice(-1)[0]?.content.slice(0, 40)}...
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="card-medical p-0 overflow-hidden lg:col-span-2 flex flex-col">
          <div className="p-4 border-b border-border">
            <h3 className="font-bold text-foreground text-sm">
              {contacts.find(c => c.id === selectedContact)?.name || 'Select a conversation'}
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {conversationMessages.map(m => (
              <div key={m.id} className={`flex ${m.senderRole === 'doctor' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] rounded-inner px-4 py-2.5 ${
                  m.senderRole === 'doctor' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'
                }`}>
                  <p className="text-sm">{m.content}</p>
                  <p className={`text-xs mt-1 ${m.senderRole === 'doctor' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                    {m.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input value={newMessage} onChange={(e) => setNewMessage(e.target.value)}
                className="input-medical flex-1" placeholder="Type a message..." />
              <button onClick={() => setNewMessage('')} className="btn-primary px-4"><Send size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
};

export default DoctorMessages;
