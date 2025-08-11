import { useEffect, useState } from "react";
import ChatsWindow from "./components/ChatsWindow";
import PromptInput from "./components/PromptInput";
import { io } from "socket.io-client";

const App = () => {
	const [messages, setMessages] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [socket, setSocket] = useState(null);

	useEffect(() => {
		const socketInstance = io("http://localhost:3000");
		setSocket(socketInstance);

		socketInstance.on("connect", () => {
			console.log("🟢 Connected to server");
		});

		socketInstance.on("ai-message-response", (response) => {
			setIsLoading(false);

			setMessages((prev) => [...prev, { role: "bot", message: response, timestamp: new Date().toLocaleTimeString() }]);
		});
	}, []);

	function handleSetUserMessages(message) {
		setMessages((prev) => [...prev, { role: "user", message }]);
		socket.emit("user-message", message);

		setIsLoading(true);
	}

	return (
		<div className="bg-zinc-900 h-screen p-[1.1rem]">
			<div className="flex flex-col h-[calc(97vh-1rem)]">
				<ChatsWindow messages={messages} loading={isLoading} />
				<PromptInput handleSetUserMessages={handleSetUserMessages} loading={isLoading} />
			</div>
		</div>
	);
};

export default App;
