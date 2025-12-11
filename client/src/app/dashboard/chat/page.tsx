'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Send, Bot, User } from 'lucide-react';

export default function ChatPage() {
    const [messages, setMessages] = useState([
        { role: 'ai', content: 'Hello! I am SmartCoder. How can I help you with your studies today?' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages([...messages, { role: 'user', content: input }]);
        setInput('');

        // Mock AI response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'ai', content: 'This is a simulated response. In the real app, this would connect to the backend API.' }]);
        }, 1000);
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col gap-4">
            <Card className="flex-1 overflow-y-auto flex flex-col gap-4 p-4 bg-gray-50">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'ai' ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-600'}`}>
                            {msg.role === 'ai' ? <Bot size={18} /> : <User size={18} />}
                        </div>
                        <div className={`max-w-[80%] p-3 rounded-lg text-sm ${msg.role === 'ai' ? 'bg-white border border-gray-200' : 'bg-[#2563EB] text-white'}`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
            </Card>

            <div className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask SmartCoder..."
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <Button onClick={handleSend} className="px-3">
                    <Send size={20} />
                </Button>
            </div>
        </div>
    );
}
