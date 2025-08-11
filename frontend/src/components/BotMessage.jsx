import { Bot } from "lucide-react";
import MessageIcon from "./MessageIcon";

const BotMessage = () => {
	return (
		<div className="flex justify-end">
			<div className="w-fit mb-4 flex flex-col items-end text-right">
				<MessageIcon icon={<Bot size="1.35rem" />} />
				<div className="bg-zinc-700/65 text-zinc-300 py-4 px-6 rounded-xl rounded-tr-none">What is an API?</div>
			</div>
		</div>
	);
};

export default BotMessage;
