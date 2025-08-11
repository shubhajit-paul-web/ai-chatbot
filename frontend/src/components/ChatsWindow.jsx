import { Bot, User } from "lucide-react";
import Message from "./Message";
import Header from "./Header";
import { useEffect, useRef } from "react";

const ChatsWindow = ({ messages, loading }) => {
	const bottomRef = useRef(null);

	// Auto-scroll to bottom when messages change
	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages]);	

	return (
		<div className="w-full flex-1 bg-zinc-800/65 mt-1 mb-4 p-5 rounded-xl relative overflow-y-auto">
			<Header />
			{!messages.length ? <p className="text-zinc-600 text-lg font-medium absolute top-[50%] left-[50%] -translate-[50%]">No conversations found...</p> : ""}

			{messages.map((message, index) => (
				<Message key={index} data={message} direction={message.role === "user" ? "right" : "left"} icon={message.role === "user" ? <User size="1.3rem" /> : <Bot size="1.3rem" />} />
			))}

			{loading && <Message data="Generating response..." direction="left" icon={<Bot size="1.3rem" />} className="animate-pulse" />}

			{/* Invisible div at bottom for scroll target */}
			<div ref={bottomRef} />
		</div>
	);
};

export default ChatsWindow;
