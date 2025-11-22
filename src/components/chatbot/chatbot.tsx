
"use client";

import { useState, useRef, useEffect, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { MessageSquare, X, Send, Bot, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { askChatbot } from "@/app/actions";
import { cn } from "@/lib/utils";
import { useFirebase } from "@/firebase/provider";
import { collection, addDoc, serverTimestamp, onSnapshot, query, orderBy } from 'firebase/firestore';
import { signInAnonymously } from "firebase/auth";

type Message = {
  role: "user" | "bot";
  text: string;
};

const initialState = {
  answer: "",
  error: "",
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" size="icon" disabled={pending} aria-label="Send message">
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </Button>
    );
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [formState, formAction] = useActionState(askChatbot, initialState);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { firestore, auth, user, isUserLoading } = useFirebase();
  const [chatbotSessionId, setChatbotSessionId] = useState<string | null>(null);

  useEffect(() => {
    if (!isUserLoading && !user) {
      signInAnonymously(auth);
    }
  }, [isUserLoading, user, auth]);
  
  useEffect(() => {
    if (user && firestore) {
      const createSession = async () => {
        const sessionRef = await addDoc(collection(firestore, 'chatbotSessions'), {
          userIdentifier: user.uid,
          startTime: serverTimestamp(),
        });
        setChatbotSessionId(sessionRef.id);
      };
      createSession();
    }
  }, [user, firestore]);

  useEffect(() => {
    if (chatbotSessionId) {
      const messagesRef = collection(firestore, 'chatbotSessions', chatbotSessionId, 'chatMessages');
      const q = query(messagesRef, orderBy('timestamp'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const newMessages: Message[] = snapshot.docs.map(doc => ({
          role: doc.data().senderType,
          text: doc.data().messageText,
        }));
        if (newMessages.length > 0) {
            setMessages(newMessages);
        } else {
             setMessages([{
                role: "bot",
                text: "Hi! 👋 How can we help grow your business today?",
            }]);
        }
      });
      return () => unsubscribe();
    } else {
        setMessages([{
            role: "bot",
            text: "Hi! 👋 How can we help grow your business today?",
        }]);
    }
  }, [chatbotSessionId, firestore]);


  useEffect(() => {
    if (formState.answer || formState.error) {
      setIsBotTyping(false);
    }
  }, [formState]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isBotTyping]);

  const handleFormSubmit = async (formData: FormData) => {
    const userMessage = formData.get("message") as string;
    if (userMessage.trim()) {
      setIsBotTyping(true);
      if (chatbotSessionId) {
        formData.append('chatbotSessionId', chatbotSessionId);
      }
      formAction(formData);
      formRef.current?.reset();
    }
  };

  const handleQuickReply = (text: string) => {
    const formData = new FormData();
    formData.append('message', text);
    handleFormSubmit(formData);
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="h-16 w-16 rounded-full bg-primary text-primary-foreground shadow-lg transition-all hover:scale-110 hover:bg-primary/90 animate-pulse-ring"
          aria-label="Toggle chatbot"
        >
          {isOpen ? <X className="h-8 w-8" /> : <MessageSquare className="h-8 w-8" />}
        </Button>
      </div>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50">
          <Card className="w-[350px] h-[500px] flex flex-col shadow-2xl rounded-2xl">
            <CardHeader className="flex-shrink-0">
              <CardTitle className="flex items-center gap-2 font-headline">
                <Bot className="text-primary" />
                Ojas Digitalis Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow overflow-hidden p-0">
              <ScrollArea className="h-full p-6" ref={scrollAreaRef}>
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={cn(
                        "flex items-start gap-3",
                        message.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      {message.role === "bot" && (
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                            <Bot size={20} />
                        </div>
                      )}
                      <div
                        className={cn(
                          "max-w-[75%] rounded-xl px-4 py-2 text-sm",
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary"
                        )}
                      >
                        {message.text}
                      </div>
                       {message.role === "user" && (
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                            <User size={20} />
                        </div>
                      )}
                    </div>
                  ))}
                  {isBotTyping && (
                    <div className="flex items-start gap-3 justify-start">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                            <Bot size={20} />
                        </div>
                        <div className="bg-secondary rounded-xl px-4 py-3 text-sm flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{animationDelay: '0s'}}></span>
                            <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{animationDelay: '0.2s'}}></span>
                            <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{animationDelay: '0.4s'}}></span>
                        </div>
                    </div>
                  )}
                  {messages.length <= 1 && !isBotTyping && (
                    <div className="flex flex-wrap gap-2 pt-4">
                        <Button variant="outline" size="sm" onClick={() => handleQuickReply('Get a Quote')}>Get a Quote</Button>
                        <Button variant="outline" size="sm" onClick={() => handleQuickReply('Learn About Services')}>About Services</Button>
                        <Button variant="outline" size="sm" onClick={() => handleQuickReply('What is the latest in SEO?')}>Latest in SEO</Button>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter className="p-4 border-t flex-shrink-0">
              <form
                ref={formRef}
                action={handleFormSubmit}
                className="flex w-full items-center space-x-2"
              >
                <Input
                  name="message"
                  placeholder="Type a message..."
                  autoComplete="off"
                />
                <SubmitButton />
              </form>
            </CardFooter>
          </Card>
        </div>
      )}
    </>
  );
}
